"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DOMAIN_TLDS } from "@/lib/constants";

export default function DomainCheckerPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [searching, setSearching] = React.useState(false);
  const [results, setResults] = React.useState<Array<{
    domain: string;
    tld: string;
    available: boolean;
    price: number;
  }> | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const cleanDomain = searchQuery.toLowerCase().replace(/\.(com|net|org|in|io|co|ai|app)$/i, "").trim();
    setSearching(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const searchResults = DOMAIN_TLDS.map(({ tld, price }) => ({
      domain: `${cleanDomain}${tld}`,
      tld,
      available: Math.random() > 0.4,
      price,
    }));

    setResults(searchResults);
    setSearching(false);
  };

  return (
    <div className="min-h-screen bg-background-gray">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-white to-background-gray py-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl float-animation" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl float-animation-slow" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-dark mb-6">
              Domain <span className="gradient-text">Availability Checker</span>
            </h1>
            <p className="text-xl text-text-gray mb-8">
              Search for your perfect domain name across multiple extensions
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch}>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="text"
                    placeholder="Enter your desired domain name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 h-12"
                  />
                  <Button type="submit" size="lg" disabled={searching || !searchQuery.trim()}>
                    {searching ? (
                      <>
                        <div className="spinner mr-2" style={{ width: 20, height: 20, borderWidth: 2 }} />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-5 w-5" />
                        Search
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </section>

      {/* Results Section */}
      {results && (
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-dark mb-2">Search Results</h2>
              <p className="text-text-gray">
                Found {results.filter(r => r.available).length} available domains
              </p>
            </div>

            <div className="space-y-3">
              {results.map((result, index) => (
                <Card
                  key={index}
                  className={`${
                    result.available ? "hover:border-primary border-2" : "opacity-60"
                  } transition-all`}
                >
                  <CardContent className="flex items-center justify-between p-5">
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full flex-shrink-0 ${
                          result.available ? "bg-success/10" : "bg-error/10"
                        }`}
                      >
                        {result.available ? (
                          <Check className="h-6 w-6 text-success" />
                        ) : (
                          <X className="h-6 w-6 text-error" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-text-dark truncate">
                          {result.domain}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={result.available ? "success" : "outline"}>
                            {result.available ? "Available" : "Taken"}
                          </Badge>
                          {result.available && DOMAIN_TLDS.find(t => t.tld === result.tld)?.popular && (
                            <Badge variant="default">Popular</Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {result.available && (
                      <div className="flex items-center gap-4 ml-4">
                        <div className="text-right hidden sm:block">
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

      {/* Info Section */}
      <section className="py-12 bg-background-gray">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>How to Choose the Perfect Domain</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-text-gray">
                <div>
                  <h4 className="font-semibold text-text-dark mb-2">Keep it Short and Simple</h4>
                  <p>
                    Shorter domain names are easier to remember, type, and share. Aim for 15 characters
                    or less if possible.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark mb-2">Make it Memorable</h4>
                  <p>
                    Choose a name that's easy to spell and pronounce. Avoid numbers and hyphens that
                    can confuse people.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark mb-2">Use the Right Extension</h4>
                  <p>
                    .com is most recognized, but industry-specific extensions (.tech, .store) or
                    country extensions (.in, .uk) can work great too.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark mb-2">Check Trademarks</h4>
                  <p>
                    Before registering, make sure your domain name doesn't infringe on existing
                    trademarks to avoid legal issues.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-text-dark mb-2">Act Fast</h4>
                  <p>
                    Good domain names go quickly. If you find one you like, register it soon before
                    someone else does.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
