"use client";

import { ToolLayout, type ToolResult } from "@/components/tools/tool-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidDomain } from "@/lib/utils";

export default function DKIMPage() {
  const analyzeDKIM = async (input: string): Promise<ToolResult> => {
    // Input can be domain or selector.domain format
    const parts = input.split(".");
    let selector = "default";
    let domain = input;

    if (parts.length > 2 && !input.includes("@")) {
      selector = parts[0];
      domain = parts.slice(1).join(".");
    }

    if (!isValidDomain(domain)) {
      return {
        status: "error",
        message: "Invalid domain format. Please enter a valid domain name or selector._domainkey.domain",
      };
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      // Try common selectors
      const selectors = [selector, "default", "google", "k1", "s1", "dkim", "mail"];
      let foundRecord = null;
      let foundSelector = "";

      for (const sel of selectors) {
        const dkimDomain = `${sel}._domainkey.${domain}`;
        try {
          const response = await fetch(
            `https://dns.google/resolve?name=${dkimDomain}&type=TXT`
          );
          const data = await response.json();

          if (data.Answer && data.Answer.length > 0) {
            foundRecord = data.Answer[0].data.replace(/"/g, "");
            foundSelector = sel;
            break;
          }
        } catch (e) {
          continue;
        }
      }

      if (!foundRecord) {
        return {
          status: "error",
          message: "No DKIM record found for this domain.",
          details: [
            { label: "Domain", value: domain },
            { label: "Selectors Tried", value: selectors.join(", ") },
          ],
          recommendations: [
            "Generate a DKIM key pair using your email service provider",
            "Add the public key to your DNS as a TXT record at selector._domainkey.yourdomain.com",
            "Common selectors include: default, google, k1, s1, mail",
            "Configure your mail server to sign outgoing emails with the private key",
            "Use a 2048-bit RSA key for better security",
          ],
        };
      }

      const analysis = analyzeDKIMRecord(foundRecord);

      return {
        status: analysis.isValid ? "success" : "warning",
        message: analysis.isValid
          ? "DKIM record found and properly configured!"
          : "DKIM record found but has some issues.",
        details: [
          { label: "Domain", value: domain, status: "success" },
          { label: "Selector", value: foundSelector, status: "success" },
          { label: "Record Location", value: `${foundSelector}._domainkey.${domain}` },
          { label: "Version", value: analysis.version || "DKIM1", status: "success" },
          { label: "Key Type", value: analysis.keyType || "RSA", status: "success" },
          { label: "Key Length", value: analysis.keyLength ? `${analysis.keyLength} bits` : "Unknown", status: analysis.keyLength >= 2048 ? "success" : "warning" },
          { label: "Hash Algorithms", value: analysis.hashAlgorithms || "sha256" },
        ],
        rawData: foundRecord,
        recommendations: analysis.recommendations,
      };
    } catch (error) {
      return {
        status: "error",
        message: "Failed to retrieve DKIM record. Please try again.",
      };
    }
  };

  return (
    <ToolLayout
      title="DKIM Validator"
      description="Validate your domain's DKIM (DomainKeys Identified Mail) record for email authentication"
      placeholder="Enter domain or selector._domainkey.domain"
      onAnalyze={analyzeDKIM}
    >
      <Card>
        <CardHeader>
          <CardTitle>What is DKIM?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-text-gray">
            <p>
              DKIM (DomainKeys Identified Mail) is an email authentication method that allows the
              receiver to verify that an email was actually sent by the domain it claims to be from,
              and that the message wasn't altered during transit.
            </p>
            <p>
              DKIM uses cryptographic signatures. When you send an email, your mail server signs it
              with a private key. The receiving server then validates the signature using the public
              key published in your DNS records.
            </p>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">DKIM Components:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Selector:</strong> Allows multiple DKIM keys per domain</li>
                <li><strong>Public Key:</strong> Published in DNS for verification</li>
                <li><strong>Private Key:</strong> Used by mail server to sign messages</li>
                <li><strong>Signature:</strong> Added to email headers</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}

function analyzeDKIMRecord(record: string) {
  const parts: Record<string, string> = {};
  const tags = record.split(";").map((s) => s.trim());

  tags.forEach((tag) => {
    const [key, value] = tag.split("=").map((s) => s.trim());
    if (key && value) {
      parts[key] = value;
    }
  });

  const publicKey = parts.p || "";
  const keyLength = publicKey.length > 0 ? estimateKeyLength(publicKey) : 0;

  const recommendations: string[] = [];

  if (keyLength < 2048) {
    recommendations.push("Consider using a 2048-bit or larger RSA key for better security");
  }

  if (!parts.p) {
    recommendations.push("DKIM record must include a public key (p=)");
  }

  if (parts.t === "y") {
    recommendations.push("Testing mode is enabled - remove t=y for production use");
  }

  if (recommendations.length === 0) {
    recommendations.push("Your DKIM configuration looks good!");
  }

  return {
    version: parts.v,
    keyType: parts.k,
    hashAlgorithms: parts.h,
    publicKey: parts.p,
    keyLength,
    isValid: publicKey.length > 0 && keyLength >= 1024,
    recommendations,
  };
}

function estimateKeyLength(base64Key: string): number {
  // Rough estimation based on base64 string length
  const binaryLength = (base64Key.length * 3) / 4;
  return Math.round(binaryLength * 8);
}
