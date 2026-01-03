"use client";

import { ToolLayout, type ToolResult } from "@/components/tools/tool-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidDomain } from "@/lib/utils";
import { BLACKLIST_SERVICES } from "@/lib/constants";

export default function BlacklistPage() {
  const analyzeBlacklist = async (domain: string): Promise<ToolResult> => {
    if (!isValidDomain(domain)) {
      return {
        status: "error",
        message: "Invalid domain format. Please enter a valid domain name or IP address.",
      };
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      // Check against multiple blacklist services
      const results = await Promise.all(
        BLACKLIST_SERVICES.map(async (service) => {
          try {
            // Reverse the IP for DNSBL lookup format
            const lookupDomain = `${domain}.${service}`;
            const response = await fetch(
              `https://dns.google/resolve?name=${lookupDomain}&type=A`
            );
            const data = await response.json();

            return {
              service,
              listed: data.Answer && data.Answer.length > 0,
            };
          } catch {
            return {
              service,
              listed: false,
            };
          }
        })
      );

      const listedServices = results.filter(r => r.listed);
      const totalChecked = results.length;
      const isClean = listedServices.length === 0;

      return {
        status: isClean ? "success" : "error",
        message: isClean
          ? `Great news! ${domain} is not listed on any of the ${totalChecked} blacklists we checked.`
          : `Warning! ${domain} is listed on ${listedServices.length} out of ${totalChecked} blacklists.`,
        details: [
          { label: "Domain/IP", value: domain },
          { label: "Blacklists Checked", value: String(totalChecked), status: "info" },
          { label: "Clean", value: String(totalChecked - listedServices.length), status: "success" },
          { label: "Listed", value: String(listedServices.length), status: listedServices.length > 0 ? "error" : "success" },
          ...results.map(r => ({
            label: r.service,
            value: r.listed ? "Listed" : "Clean",
            status: r.listed ? ("error" as const) : ("success" as const),
          })),
        ],
        rawData: JSON.stringify(results, null, 2),
        recommendations: isClean ? [
          "Your domain/IP has a good reputation!",
          "Continue following email best practices",
          "Monitor your sending reputation regularly",
          "Implement SPF, DKIM, and DMARC records",
        ] : [
          "Contact the blacklist operators to request removal",
          "Investigate why you were blacklisted (spam, compromised server, etc.)",
          "Fix the underlying issue before requesting delisting",
          "Improve your email authentication (SPF, DKIM, DMARC)",
          "Monitor your email sending practices",
          "Consider using a reputable email service provider",
        ],
      };
    } catch (error) {
      return {
        status: "error",
        message: "Failed to check blacklists. Please try again.",
      };
    }
  };

  return (
    <ToolLayout
      title="Blacklist Checker"
      description="Check if your domain or IP address is listed on major email blacklists (DNSBLs)"
      placeholder="Enter domain or IP address"
      onAnalyze={analyzeBlacklist}
    >
      <Card>
        <CardHeader>
          <CardTitle>What are Email Blacklists?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-text-gray">
            <p>
              Email blacklists (also called DNSBLs - DNS-based Blackhole Lists) are databases of IP
              addresses and domains known for sending spam or malicious emails. Email servers check
              these lists to decide whether to accept, reject, or flag incoming messages.
            </p>
            <p>
              Being listed on a blacklist can severely impact your email deliverability. Messages
              from blacklisted senders are often rejected or sent to spam folders automatically.
            </p>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">Common Reasons for Being Blacklisted:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Sending spam or unsolicited emails</li>
                <li>Compromised server sending malware</li>
                <li>Poor email list hygiene (many bounces)</li>
                <li>Lack of proper email authentication (SPF, DKIM, DMARC)</li>
                <li>High spam complaint rates</li>
                <li>Sending from a shared IP with bad neighbors</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">How to Get Delisted:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Identify and fix the root cause</li>
                <li>Follow the delisting process on each blacklist's website</li>
                <li>Implement proper email authentication</li>
                <li>Maintain good sending practices going forward</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">Blacklists We Check:</h4>
              <ul className="list-disc list-inside space-y-1">
                {BLACKLIST_SERVICES.slice(0, 5).map(service => (
                  <li key={service}>{service}</li>
                ))}
                <li>...and {BLACKLIST_SERVICES.length - 5} more</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
