"use client";

import { ToolLayout, type ToolResult } from "@/components/tools/tool-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidDomain } from "@/lib/utils";

export default function SPFPage() {
  const analyzeSPF = async (domain: string): Promise<ToolResult> => {
    if (!isValidDomain(domain)) {
      return {
        status: "error",
        message: "Invalid domain format. Please enter a valid domain name.",
      };
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const response = await fetch(
        `https://dns.google/resolve?name=${domain}&type=TXT`
      );
      const data = await response.json();

      if (!data.Answer) {
        return {
          status: "error",
          message: "No SPF record found for this domain.",
          recommendations: [
            "Add an SPF record to your DNS to specify which mail servers are authorized to send email for your domain",
            "Example SPF record: v=spf1 mx include:_spf.google.com ~all",
            "Start with a soft fail (~all) and monitor before switching to hard fail (-all)",
            "Keep your SPF record under 10 DNS lookups to avoid validation issues",
          ],
        };
      }

      const spfRecord = data.Answer.find((answer: { data: string }) =>
        answer.data.includes("v=spf1")
      );

      if (!spfRecord) {
        return {
          status: "error",
          message: "No SPF record found for this domain.",
          recommendations: [
            "Add an SPF record starting with v=spf1",
            "Specify authorized mail servers using mechanisms like ip4, mx, include",
            "End with a qualifier (all mechanism) to specify how to handle other servers",
          ],
        };
      }

      const spfData = spfRecord.data.replace(/"/g, "");
      const analysis = analyzeSPFRecord(spfData);

      return {
        status: analysis.isValid ? "success" : "warning",
        message: analysis.isValid
          ? "SPF record found and configured correctly!"
          : "SPF record found but has some issues.",
        details: [
          { label: "Domain", value: domain, status: "success" },
          { label: "SPF Record", value: spfData },
          { label: "Version", value: analysis.version, status: analysis.version === "spf1" ? "success" : "error" },
          { label: "Policy", value: analysis.policy },
          { label: "Mechanisms Count", value: String(analysis.mechanismsCount), status: analysis.mechanismsCount <= 10 ? "success" : "warning" },
          { label: "Includes", value: analysis.includes.join(", ") || "None" },
        ],
        rawData: spfData,
        recommendations: analysis.recommendations,
      };
    } catch (error) {
      return {
        status: "error",
        message: "Failed to retrieve SPF record. Please try again.",
      };
    }
  };

  return (
    <ToolLayout
      title="SPF Checker"
      description="Validate your domain's SPF (Sender Policy Framework) record to prevent email spoofing"
      placeholder="Enter domain (e.g., example.com)"
      onAnalyze={analyzeSPF}
    >
      <Card>
        <CardHeader>
          <CardTitle>What is SPF?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-text-gray">
            <p>
              SPF (Sender Policy Framework) is an email authentication method that specifies which
              mail servers are authorized to send email on behalf of your domain.
            </p>
            <p>
              When a receiving server gets an email claiming to be from your domain, it checks your
              SPF record to verify the sending server is authorized. This helps prevent spammers from
              forging your domain in email headers.
            </p>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">SPF Qualifiers:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>+all:</strong> Allow all (not recommended)</li>
                <li><strong>~all:</strong> Soft fail - accept but mark as suspicious</li>
                <li><strong>-all:</strong> Hard fail - reject (most secure)</li>
                <li><strong>?all:</strong> Neutral - no policy</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}

function analyzeSPFRecord(record: string) {
  const parts = record.split(/\s+/);
  const version = parts[0]?.replace("v=", "") || "";
  const policy = parts[parts.length - 1] || "";
  const includes = parts.filter(p => p.startsWith("include:")).map(p => p.replace("include:", ""));
  const mechanismsCount = parts.filter(p =>
    p.startsWith("include:") || p.startsWith("a:") || p.startsWith("mx:") || p.startsWith("ptr:")
  ).length;

  const recommendations: string[] = [];

  if (version !== "spf1") {
    recommendations.push("SPF record must start with v=spf1");
  }

  if (mechanismsCount > 10) {
    recommendations.push("SPF record has more than 10 DNS lookups, which may cause validation failures");
  }

  if (policy === "+all") {
    recommendations.push("Policy +all allows anyone to send email from your domain - this is not secure");
  } else if (policy === "~all") {
    recommendations.push("Consider using -all for stricter policy after monitoring");
  }

  if (!policy.includes("all")) {
    recommendations.push("SPF record should end with an 'all' mechanism");
  }

  if (recommendations.length === 0) {
    recommendations.push("Your SPF record looks good!");
  }

  return {
    version,
    policy,
    includes,
    mechanismsCount,
    isValid: version === "spf1" && mechanismsCount <= 10 && policy.includes("all"),
    recommendations,
  };
}
