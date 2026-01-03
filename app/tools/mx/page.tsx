"use client";

import { ToolLayout, type ToolResult } from "@/components/tools/tool-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidDomain } from "@/lib/utils";

export default function MXPage() {
  const analyzeMX = async (domain: string): Promise<ToolResult> => {
    if (!isValidDomain(domain)) {
      return {
        status: "error",
        message: "Invalid domain format. Please enter a valid domain name.",
      };
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const response = await fetch(
        `https://dns.google/resolve?name=${domain}&type=MX`
      );
      const data = await response.json();

      if (!data.Answer || data.Answer.length === 0) {
        return {
          status: "error",
          message: "No MX records found for this domain.",
          recommendations: [
            "Add MX records to your DNS to receive emails",
            "Point to your email service provider's mail servers",
            "Set appropriate priority values (lower = higher priority)",
            "Have at least 2 MX records for redundancy",
          ],
        };
      }

      const mxRecords = data.Answer
        .map((answer: { data: string }) => {
          const parts = answer.data.split(" ");
          return {
            priority: parseInt(parts[0]),
            server: parts[1].replace(/\.$/, ""),
          };
        })
        .sort((a: { priority: number }, b: { priority: number }) => a.priority - b.priority);

      const hasMultipleRecords = mxRecords.length >= 2;
      const hasValidPriorities = mxRecords.every((r: { priority: number }) => r.priority >= 0);

      return {
        status: hasMultipleRecords && hasValidPriorities ? "success" : "warning",
        message: hasMultipleRecords
          ? `Found ${mxRecords.length} MX records configured correctly!`
          : "Found MX records but configuration could be improved.",
        details: [
          { label: "Domain", value: domain, status: "success" },
          { label: "Total MX Records", value: String(mxRecords.length), status: hasMultipleRecords ? "success" : "warning" },
          ...mxRecords.map((mx: { priority: number; server: string }, index: number) => ({
            label: `MX Record ${index + 1}`,
            value: `Priority: ${mx.priority}, Server: ${mx.server}`,
            status: "info" as const,
          })),
        ],
        rawData: JSON.stringify(mxRecords, null, 2),
        recommendations: getRecommendations(mxRecords),
      };
    } catch (error) {
      return {
        status: "error",
        message: "Failed to retrieve MX records. Please try again.",
      };
    }
  };

  return (
    <ToolLayout
      title="MX Lookup"
      description="Check your domain's MX (Mail Exchange) records to verify email server configuration"
      placeholder="Enter domain (e.g., example.com)"
      onAnalyze={analyzeMX}
    >
      <Card>
        <CardHeader>
          <CardTitle>What are MX Records?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-text-gray">
            <p>
              MX (Mail Exchange) records are DNS records that specify which mail servers are
              responsible for receiving email on behalf of your domain. When someone sends an email
              to your domain, their mail server looks up your MX records to know where to deliver it.
            </p>
            <p>
              Multiple MX records can be configured for redundancy. If the primary mail server is
              unavailable, the sending server will try the next one based on priority values.
            </p>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">Priority Values:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Lower values = Higher priority:</strong> The mail server with priority 10 is tried before priority 20</li>
                <li><strong>Equal priorities:</strong> Mail servers with the same priority are tried in random order</li>
                <li><strong>Typical range:</strong> 0-65535, but commonly use 10, 20, 30, etc.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">Best Practices:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Have at least 2 MX records for redundancy</li>
                <li>Use different mail servers in different locations</li>
                <li>Set appropriate priority spacing (10, 20, 30)</li>
                <li>Point to mail servers, not CNAME records</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}

function getRecommendations(mxRecords: Array<{ priority: number; server: string }>): string[] {
  const recommendations: string[] = [];

  if (mxRecords.length === 1) {
    recommendations.push("Add a backup MX record for redundancy in case the primary server is down");
  }

  if (mxRecords.length > 5) {
    recommendations.push("Having more than 5 MX records is unusual and may not be necessary");
  }

  const priorities = mxRecords.map(r => r.priority);
  const uniquePriorities = new Set(priorities);
  if (uniquePriorities.size !== priorities.length) {
    recommendations.push("Multiple servers have the same priority - ensure this is intentional");
  }

  const hasLargePriorityGaps = mxRecords.some((r, i) => {
    if (i === 0) return false;
    return r.priority - mxRecords[i - 1].priority > 50;
  });

  if (hasLargePriorityGaps) {
    recommendations.push("Consider using smaller priority value gaps (e.g., 10, 20, 30) for better clarity");
  }

  if (recommendations.length === 0) {
    recommendations.push("Your MX records are properly configured!");
  }

  return recommendations;
}
