import Link from "next/link";
import { Shield, CheckCircle, Key, Server, AlertTriangle, Globe, Info, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tools = [
  {
    icon: Shield,
    title: "DMARC Analyzer",
    description: "Check your domain's DMARC record for email authentication",
    href: "/tools/dmarc",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: CheckCircle,
    title: "SPF Checker",
    description: "Validate your SPF record to prevent email spoofing",
    href: "/tools/spf",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Key,
    title: "DKIM Validator",
    description: "Test your DKIM configuration for email signing",
    href: "/tools/dkim",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Server,
    title: "MX Lookup",
    description: "Check mail server records for your domain",
    href: "/tools/mx",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: AlertTriangle,
    title: "Blacklist Checker",
    description: "Verify if your domain is on any email blacklists",
    href: "/tools/blacklist",
    color: "from-red-500 to-rose-500",
  },
  {
    icon: Globe,
    title: "Domain Checker",
    description: "Check domain availability for registration",
    href: "/tools/domain-checker",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: Info,
    title: "WHOIS Lookup",
    description: "Get detailed domain registration information",
    href: "/tools/whois",
    color: "from-indigo-500 to-blue-500",
  },
];

export function ToolsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-dark mb-4">
            Free Email <span className="gradient-text">Security Tools</span>
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            Comprehensive suite of tools to analyze and secure your email infrastructure
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Link key={index} href={tool.href}>
                <Card hover className="h-full group">
                  <CardHeader>
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${tool.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {tool.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                      Try Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
