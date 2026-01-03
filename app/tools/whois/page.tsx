"use client";

import { ToolLayout, type ToolResult } from "@/components/tools/tool-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isValidDomain } from "@/lib/utils";

export default function WHOISPage() {
  const analyzeWHOIS = async (domain: string): Promise<ToolResult> => {
    if (!isValidDomain(domain)) {
      return {
        status: "error",
        message: "Invalid domain format. Please enter a valid domain name.",
      };
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      // Note: In production, you would call a WHOIS API service
      // For now, we'll show mock data structure

      // Simulated WHOIS data
      const mockData = {
        domainName: domain.toUpperCase(),
        registrar: "Example Registrar, Inc.",
        registrarUrl: "https://www.example-registrar.com",
        creationDate: "2020-01-15T00:00:00Z",
        expirationDate: "2026-01-15T00:00:00Z",
        updatedDate: "2025-01-01T00:00:00Z",
        status: ["clientTransferProhibited", "clientUpdateProhibited"],
        nameServers: ["ns1.example.com", "ns2.example.com"],
        dnssec: "unsigned",
      };

      const createdDate = new Date(mockData.creationDate);
      const expiresDate = new Date(mockData.expirationDate);
      const daysUntilExpiry = Math.ceil((expiresDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      const domainAge = Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24 * 365));

      return {
        status: daysUntilExpiry > 30 ? "success" : "warning",
        message: daysUntilExpiry > 30
          ? "Domain registration information retrieved successfully!"
          : `Warning: Domain expires in ${daysUntilExpiry} days!`,
        details: [
          { label: "Domain Name", value: mockData.domainName, status: "success" },
          { label: "Registrar", value: mockData.registrar },
          { label: "Registrar URL", value: mockData.registrarUrl },
          { label: "Created", value: createdDate.toLocaleDateString() },
          { label: "Expires", value: expiresDate.toLocaleDateString(), status: daysUntilExpiry > 30 ? "success" : "warning" },
          { label: "Days Until Expiry", value: String(daysUntilExpiry), status: daysUntilExpiry > 30 ? "success" : "warning" },
          { label: "Domain Age", value: `${domainAge} years` },
          { label: "Last Updated", value: new Date(mockData.updatedDate).toLocaleDateString() },
          { label: "Status", value: mockData.status.join(", ") },
          { label: "Name Servers", value: mockData.nameServers.join(", ") },
          { label: "DNSSEC", value: mockData.dnssec },
        ],
        rawData: JSON.stringify(mockData, null, 2),
        recommendations: getRecommendations(daysUntilExpiry, mockData.dnssec),
      };
    } catch (error) {
      return {
        status: "error",
        message: "Failed to retrieve WHOIS information. Please try again.",
        recommendations: [
          "This is a demo version. In production, integrate with a WHOIS API service",
          "Popular WHOIS APIs: WhoisXML API, DomainTools, or RDAP",
          "Some domains have WHOIS privacy protection enabled",
        ],
      };
    }
  };

  return (
    <ToolLayout
      title="WHOIS Lookup"
      description="Get detailed domain registration information including registrar, dates, and nameservers"
      placeholder="Enter domain (e.g., example.com)"
      onAnalyze={analyzeWHOIS}
    >
      <Card>
        <CardHeader>
          <CardTitle>What is WHOIS?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-text-gray">
            <p>
              WHOIS is a query and response protocol used to query databases that store information
              about registered domain names, IP addresses, and autonomous systems. It provides public
              information about who owns or manages a domain.
            </p>
            <p>
              WHOIS records typically include the registrar, registration dates, expiration date,
              name servers, and sometimes contact information (if WHOIS privacy is not enabled).
            </p>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">Information You Can Find:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Registrar:</strong> The company where the domain was registered</li>
                <li><strong>Registration Date:</strong> When the domain was first registered</li>
                <li><strong>Expiration Date:</strong> When the domain registration expires</li>
                <li><strong>Name Servers:</strong> DNS servers handling the domain</li>
                <li><strong>Status:</strong> Current state of the domain (active, locked, etc.)</li>
                <li><strong>Contact Info:</strong> If WHOIS privacy is not enabled</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-text-dark mb-2">Common Use Cases:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Check if a domain is available for registration</li>
                <li>Find out when a domain expires</li>
                <li>Identify the domain owner or registrar</li>
                <li>Verify DNS server configuration</li>
                <li>Research domain history and age</li>
              </ul>
            </div>
            <div className="p-4 bg-warning/10 border border-warning rounded-lg">
              <p className="text-sm text-warning font-semibold mb-1">⚠️ Demo Mode</p>
              <p className="text-sm">
                This tool currently displays sample data. In production, integrate with a WHOIS API
                service like WhoisXML API or DomainTools for real-time data.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}

function getRecommendations(daysUntilExpiry: number, dnssec: string): string[] {
  const recommendations: string[] = [];

  if (daysUntilExpiry < 30) {
    recommendations.push("⚠️ URGENT: Your domain expires soon! Renew it immediately to avoid losing it.");
  } else if (daysUntilExpiry < 90) {
    recommendations.push("Consider renewing your domain soon to avoid last-minute issues.");
  }

  if (dnssec === "unsigned") {
    recommendations.push("Consider enabling DNSSEC for additional DNS security.");
  }

  recommendations.push("Enable auto-renewal to prevent accidental domain expiration.");
  recommendations.push("Keep your registrar contact information up to date.");
  recommendations.push("Consider WHOIS privacy protection to hide personal information.");

  return recommendations;
}
