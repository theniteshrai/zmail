"use client";

import * as React from "react";
import { Search, Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DOMAIN_TLDS } from "@/lib/constants";
import { isValidDomain } from "@/lib/utils";
import Link from "next/link";

export default function DomainsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [searching, setSearching] = React.useState(false);
  const [searchResults, setSearchResults] = React.useState<Array<{
    domain: string;
    tld: string;
    available: boolean;
    price: number;
  }> | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    // Remove any existing TLD and clean the domain name
    const cleanDomain = searchQuery.toLowerCase().replace(/\.(com|net|org|in|io|co|ai|app)$/i, "").trim();

    setSearching(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Generate mock results for all TLDs
    const results = DOMAIN_TLDS.map(({ tld, price }) => ({
      domain: `${cleanDomain}${tld}`,
      tld,
      available: Math.random() > 0.5, // Mock availability
      price,
    }));

    setSearchResults(results);
    setSearching(false);
  };

  return (
    <div className="min-h-screen bg-background-gray">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-white to-background-gray py-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl float-animation" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl float-animation-slow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-dark mb-6">
              Find Your Perfect <span className="gradient-text">Domain</span>
            </h1>
            <p className="text-xl text-text-gray max-w-3xl mx-auto mb-12">
              Search and register your domain name. Free WHOIS privacy and DNS management included.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Enter your domain name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-14 text-lg"
                  />
                </div>
                <Button
                  type="submit"
                  size="xl"
                  disabled={searching || !searchQuery.trim()}
                  loading={searching}
                >
                  {!searching && <Search className="mr-2 h-5 w-5" />}
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Search Results */}
      {searchResults && (
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-dark mb-4">
                Available Domains
              </h2>
              <p className="text-lg text-text-gray">
                Choose your perfect domain from the options below
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {searchResults.map((result, index) => (
                <Card
                  key={index}
                  className={`${
                    result.available ? "hover:border-primary" : "opacity-60"
                  } transition-all`}
                >
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                          result.available
                            ? "bg-success/10"
                            : "bg-error/10"
                        }`}
                      >
                        {result.available ? (
                          <Check className="h-6 w-6 text-success" />
                        ) : (
                          <X className="h-6 w-6 text-error" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-text-dark">
                          {result.domain}
                        </h3>
                        <p className="text-sm text-text-gray">
                          {result.available ? "Available" : "Not Available"}
                        </p>
                      </div>
                    </div>

                    {result.available && (
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-text-dark">
                            ₹{result.price}
                          </div>
                          <div className="text-sm text-text-gray">/year</div>
                        </div>
                        <Link href={`/checkout?domain=${result.domain}`}>
                          <Button>
                            Register
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular TLDs Section */}
      <section className="py-20 bg-background-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-dark mb-4">
              Popular Domain Extensions
            </h2>
            <p className="text-lg text-text-gray">
              Choose from a wide range of domain extensions
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {DOMAIN_TLDS.map((tld, index) => (
              <Card key={index} hover className="text-center">
                <CardHeader>
                  <CardTitle className="text-2xl">
                    {tld.tld}
                  </CardTitle>
                  {tld.popular && (
                    <Badge variant="default" className="mt-2">Popular</Badge>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-xl font-bold text-text-dark mb-2">
                    ₹{tld.price}
                  </div>
                  <div className="text-sm text-text-gray">/year</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-dark mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-text-gray">
              Free features included with every domain registration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Free WHOIS Privacy",
                description: "Protect your personal information from public WHOIS databases",
              },
              {
                title: "DNS Management",
                description: "Easy-to-use DNS management panel with instant updates",
              },
              {
                title: "Email Forwarding",
                description: "Forward unlimited emails to any email address",
              },
              {
                title: "Domain Lock",
                description: "Prevent unauthorized domain transfers with domain lock",
              },
              {
                title: "Auto-Renewal",
                description: "Never lose your domain with automatic renewal",
              },
              {
                title: "24/7 Support",
                description: "Expert support team available round the clock",
              },
            ].map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-gray">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Register Your Domain?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Get your domain and email hosting together for the best experience
          </p>
          <Link href="/checkout">
            <Button size="xl" variant="secondary">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
