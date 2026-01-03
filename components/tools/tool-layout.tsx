"use client";

import * as React from "react";
import { AlertCircle, CheckCircle, XCircle, Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ToolLayoutProps {
  title: string;
  description: string;
  placeholder: string;
  onAnalyze: (value: string) => Promise<ToolResult>;
  children?: React.ReactNode;
}

export interface ToolResult {
  status: "success" | "warning" | "error";
  message: string;
  details?: Array<{
    label: string;
    value: string;
    status?: "success" | "warning" | "error" | "info";
  }>;
  rawData?: string;
  recommendations?: string[];
}

export function ToolLayout({ title, description, placeholder, onAnalyze, children }: ToolLayoutProps) {
  const [inputValue, setInputValue] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<ToolResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await onAnalyze(inputValue.trim());
      setResult(res);
    } catch (error) {
      setResult({
        status: "error",
        message: "An error occurred while analyzing. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: "success" | "warning" | "error") => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-6 w-6 text-success" />;
      case "warning":
        return <AlertCircle className="h-6 w-6 text-warning" />;
      case "error":
        return <XCircle className="h-6 w-6 text-error" />;
    }
  };

  const getStatusColor = (status: "success" | "warning" | "error" | "info") => {
    switch (status) {
      case "success":
        return "text-success bg-success/10 border-success";
      case "warning":
        return "text-warning bg-warning/10 border-warning";
      case "error":
        return "text-error bg-error/10 border-error";
      case "info":
        return "text-info bg-info/10 border-info";
    }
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
              {title}
            </h1>
            <p className="text-xl text-text-gray mb-8">{description}</p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSubmit}>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="text"
                    placeholder={placeholder}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 h-12"
                  />
                  <Button type="submit" size="lg" disabled={loading || !inputValue.trim()}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </section>

      {/* Results Section */}
      {result && (
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Status Card */}
            <Card className={`mb-6 border-2 ${getStatusColor(result.status)}`}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  {getStatusIcon(result.status)}
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">
                      {result.status === "success" && "Analysis Complete"}
                      {result.status === "warning" && "Issues Found"}
                      {result.status === "error" && "Error Detected"}
                    </CardTitle>
                    <CardDescription className="text-base text-text-dark">
                      {result.message}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Details */}
            {result.details && result.details.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {result.details.map((detail, index) => (
                      <div key={index} className="flex items-start justify-between gap-4 pb-4 border-b last:border-0 last:pb-0">
                        <div className="flex-1">
                          <div className="font-medium text-text-dark mb-1">{detail.label}</div>
                          <div className="text-sm text-text-gray break-all">{detail.value}</div>
                        </div>
                        {detail.status && (
                          <Badge variant={detail.status === "success" ? "success" : detail.status === "error" ? "error" : "warning"}>
                            {detail.status}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recommendations */}
            {result.recommendations && result.recommendations.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Info className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
                        <span className="text-text-gray">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Raw Data */}
            {result.rawData && (
              <Card>
                <CardHeader>
                  <CardTitle>Raw Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-background-gray p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{result.rawData}</code>
                  </pre>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* Additional Content */}
      {children && (
        <section className="py-12 bg-background-gray">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </section>
      )}
    </div>
  );
}
