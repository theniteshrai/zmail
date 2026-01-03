"use client";

import { ToolLayout, type ToolResult } from "@/components/tools/tool-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidDomain } from "@/lib/utils";

export default function DMARCPage() {
  const analyzeDMARC = async (domain: string): Promise<ToolResult> => {
    // Validate domain
    if (!isValidDomain(domain)) {
      return {
        status: "error",
        message: "Invalid domain format. Please enter a valid domain name.",
      };
    }

    // Simulate API call to check DMARC record
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      // Call DNS API to get DMARC record
      const dmarcDomain = `_dmarc.${domain}`;
      const response = await fetch(
        `https://dns.google/resolve?name=${dmarcDomain}&type=TXT`
      );
      const data = await response.json();

      if (!data.Answer || data.Answer.length === 0) {
        return {
          status: "error",
          message: "No DMARC record found for this domain.",
          recommendations: [
            "Add a DMARC record to your DNS to protect against email spoofing",
            "Start with a monitoring policy: v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com",
            "Monitor reports for a few weeks before enforcing stricter policies",
            "Gradually move to p=quarantine then p=reject for maximum protection",
          ],
        };
      }

      const dmarcRecord = data.Answer[0].data.replace(/"/g, "");
      const parsedDMARC = parseDMARCRecord(dmarcRecord);

      const hasStrictPolicy = parsedDMARC.policy === "reject" || parsedDMARC.policy === "quarantine";
      const hasReporting = parsedDMARC.rua || parsedDMARC.ruf;

      return {
        status: hasStrictPolicy ? "success" : "warning",
        message: hasStrictPolicy
          ? "DMARC record found and properly configured!"
          : "DMARC record found but could be improved.",
        details: [
          { label: "Domain", value: domain, status: "success" },
          { label: "DMARC Record", value: dmarcRecord },
          { label: "Policy", value: parsedDMARC.policy, status: hasStrictPolicy ? "success" : "warning" },
          { label: "Subdomain Policy", value: parsedDMARC.sp || "Not set" },
          { label: "Aggregate Reports", value: parsedDMARC.rua || "Not configured", status: parsedDMARC.rua ? "success" : "warning" },
          { label: "Forensic Reports", value: parsedDMARC.ruf || "Not configured" },
          { label: "Alignment (DKIM)", value: parsedDMARC.adkim || "relaxed" },
          { label: "Alignment (SPF)", value: parsedDMARC.aspf || "relaxed" },
        ],
        rawData: dmarcRecord,
        recommendations: getRecommendations(parsedDMARC),
      };
    } catch (error) {
      return {
        status: "error",
        message: "Failed to retrieve DMARC record. Please try again.",
      };
    }
  };

  return (
    <ToolLayout
      title="DMARC Analyzer"
      description="Check and validate your domain's DMARC (Domain-based Message Authentication, Reporting & Conformance) record"
      placeholder="Enter domain (e.g., example.com)"
      onAnalyze={analyzeDMARC}
    >
      <Card>
        <CardHeader>
          <CardTitle>What is DMARC?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-text-gray">
            <p>
              DMARC (Domain-based Message Authentication, Reporting & Conformance) is an email
              authentication protocol that helps protect your domain from email spoofing and phishing
              attacks.
            </p>
            <p>
              It works with SPF and DKIM to verify that emails sent from your domain are legitimate.
              DMARC allows you to specify how receiving mail servers should handle emails that fail
              authentication checks.
            </p>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">DMARC Policies:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>none:</strong> Monitor only, no action taken on failed emails</li>
                <li><strong>quarantine:</strong> Failed emails are marked as spam</li>
                <li><strong>reject:</strong> Failed emails are rejected entirely (most secure)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}

function parseDMARCRecord(record: string) {
  const parts: Record<string, string> = {};
  const tags = record.split(";").map((s) => s.trim());

  tags.forEach((tag) => {
    const [key, value] = tag.split("=").map((s) => s.trim());
    if (key && value) {
      parts[key] = value;
    }
  });

  return {
    version: parts.v || "",
    policy: parts.p || "none",
    sp: parts.sp,
    rua: parts.rua,
    ruf: parts.ruf,
    adkim: parts.adkim,
    aspf: parts.aspf,
    pct: parts.pct,
    ri: parts.ri,
  };
}

function getRecommendations(dmarc: ReturnType<typeof parseDMARCRecord>): string[] {
  const recommendations: string[] = [];

  if (dmarc.policy === "none") {
    recommendations.push("Consider upgrading to p=quarantine or p=reject for better protection");
  }

  if (!dmarc.rua) {
    recommendations.push("Add aggregate reporting (rua) to monitor DMARC performance");
  }

  if (!dmarc.sp) {
    recommendations.push("Set a subdomain policy (sp) to control subdomain behavior");
  }

  if (dmarc.adkim === "r" || !dmarc.adkim) {
    recommendations.push("Consider using strict DKIM alignment (adkim=s) for stronger validation");
  }

  if (dmarc.aspf === "r" || !dmarc.aspf) {
    recommendations.push("Consider using strict SPF alignment (aspf=s) for stronger validation");
  }

  if (recommendations.length === 0) {
    recommendations.push("Your DMARC configuration looks good! Continue monitoring reports.");
  }

  return recommendations;
}
