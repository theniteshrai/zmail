"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PLANS, DOMAIN_TLDS, CURRENCIES, type PlanId, type CurrencyCode } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, name: "Domain", description: "Choose your domain" },
  { id: 2, name: "Plan", description: "Select a plan" },
  { id: 3, name: "Account", description: "Create account" },
  { id: 4, name: "Payment", description: "Complete order" },
];

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [currency, setCurrency] = React.useState<CurrencyCode>("INR");

  // Step 1: Domain
  const [domainType, setDomainType] = React.useState<"existing" | "new">("new");
  const [domainName, setDomainName] = React.useState(searchParams.get("domain") || "");
  const [selectedTld, setSelectedTld] = React.useState(".com");

  // Step 2: Plan
  const [selectedPlan, setSelectedPlan] = React.useState<PlanId>(
    (searchParams.get("plan")?.toUpperCase() as PlanId) || "BUSINESS"
  );
  const [billingPeriod, setBillingPeriod] = React.useState<"monthly" | "annual">("monthly");

  // Step 3: Account
  const [accountData, setAccountData] = React.useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // Calculate total
  const plan = PLANS[selectedPlan];
  const planPrice = plan.prices[currency][billingPeriod];
  const domainPrice = domainType === "new" ? (DOMAIN_TLDS.find(t => t.tld === selectedTld)?.price || 0) / (currency === "INR" ? 1 : 100) : 0;
  const total = planPrice + domainPrice;

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    // Process payment
    console.log("Processing order:", {
      domain: domainType === "new" ? `${domainName}${selectedTld}` : domainName,
      plan: selectedPlan,
      billingPeriod,
      account: accountData,
      total,
      currency,
    });
    alert("Order processed! (Demo mode)");
  };

  return (
    <div className="min-h-screen bg-background-gray py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {STEPS.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors",
                      currentStep > step.id
                        ? "border-primary bg-primary text-white"
                        : currentStep === step.id
                        ? "border-primary bg-white text-primary"
                        : "border-border bg-white text-text-gray"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <span className="font-bold">{step.id}</span>
                    )}
                  </div>
                  <div className="mt-2 text-center hidden sm:block">
                    <div className="text-sm font-semibold text-text-dark">{step.name}</div>
                    <div className="text-xs text-text-gray">{step.description}</div>
                  </div>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="w-16 sm:w-32 h-0.5 bg-border mx-2 sm:mx-4" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{STEPS[currentStep - 1].name}</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Step 1: Domain */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-4">
                        Do you have a domain?
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => setDomainType("existing")}
                          className={cn(
                            "p-4 rounded-lg border-2 transition-colors text-left",
                            domainType === "existing"
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <div className="font-semibold">I have a domain</div>
                          <div className="text-sm text-text-gray">Use existing domain</div>
                        </button>
                        <button
                          onClick={() => setDomainType("new")}
                          className={cn(
                            "p-4 rounded-lg border-2 transition-colors text-left",
                            domainType === "new"
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <div className="font-semibold">Register new</div>
                          <div className="text-sm text-text-gray">Buy a new domain</div>
                        </button>
                      </div>
                    </div>

                    {domainType === "existing" ? (
                      <Input
                        label="Enter your domain"
                        placeholder="example.com"
                        value={domainName}
                        onChange={(e) => setDomainName(e.target.value)}
                      />
                    ) : (
                      <div>
                        <label className="block text-sm font-medium text-text-dark mb-2">
                          Choose your domain
                        </label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="yourdomain"
                            value={domainName}
                            onChange={(e) => setDomainName(e.target.value)}
                            className="flex-1"
                          />
                          <select
                            value={selectedTld}
                            onChange={(e) => setSelectedTld(e.target.value)}
                            className="px-4 py-2 rounded-lg border border-border bg-white"
                          >
                            {DOMAIN_TLDS.map((tld) => (
                              <option key={tld.tld} value={tld.tld}>
                                {tld.tld} - ₹{tld.price}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Plan */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    {/* Billing Toggle */}
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => setBillingPeriod("monthly")}
                        className={cn(
                          "px-6 py-2 rounded-lg font-semibold transition-colors",
                          billingPeriod === "monthly"
                            ? "bg-primary text-white"
                            : "bg-white text-text-dark border border-border"
                        )}
                      >
                        Monthly
                      </button>
                      <button
                        onClick={() => setBillingPeriod("annual")}
                        className={cn(
                          "px-6 py-2 rounded-lg font-semibold transition-colors relative",
                          billingPeriod === "annual"
                            ? "bg-primary text-white"
                            : "bg-white text-text-dark border border-border"
                        )}
                      >
                        Annual
                        <span className="absolute -top-2 -right-2 bg-success text-white text-xs px-2 py-0.5 rounded-full">
                          Save 20%
                        </span>
                      </button>
                    </div>

                    {/* Plans */}
                    <div className="space-y-4">
                      {Object.values(PLANS).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setSelectedPlan(p.id.toUpperCase() as PlanId)}
                          className={cn(
                            "w-full p-6 rounded-lg border-2 transition-all text-left",
                            selectedPlan === p.id.toUpperCase()
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-xl font-bold">{p.name}</h3>
                                {p.popular && <Badge>Most Popular</Badge>}
                              </div>
                              <p className="text-sm text-text-gray mb-4">{p.description}</p>
                              <div className="grid grid-cols-2 gap-2">
                                {p.features.slice(0, 4).map((feature, i) => (
                                  <div key={i} className="flex items-start gap-2 text-sm">
                                    <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                    <span className="text-text-gray">{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <div className="text-3xl font-bold text-text-dark">
                                {CURRENCIES[currency].symbol}{p.prices[currency][billingPeriod]}
                              </div>
                              <div className="text-sm text-text-gray">
                                /{billingPeriod === "monthly" ? "mo" : "yr"}
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Account */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <Input
                      label="Full Name"
                      placeholder="John Doe"
                      value={accountData.name}
                      onChange={(e) => setAccountData({ ...accountData, name: e.target.value })}
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="you@example.com"
                      value={accountData.email}
                      onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
                      required
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      placeholder="+91 1234567890"
                      value={accountData.phone}
                      onChange={(e) => setAccountData({ ...accountData, phone: e.target.value })}
                      required
                    />
                    <Input
                      label="Password"
                      type="password"
                      placeholder="••••••••"
                      value={accountData.password}
                      onChange={(e) => setAccountData({ ...accountData, password: e.target.value })}
                      required
                    />
                  </div>
                )}

                {/* Step 4: Payment */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="p-6 bg-background-gray rounded-lg">
                      <h3 className="font-semibold mb-4">Payment Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Domain:</span>
                          <span className="font-semibold">
                            {domainType === "new" ? `${domainName}${selectedTld}` : domainName}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Plan:</span>
                          <span className="font-semibold">{plan.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Billing:</span>
                          <span className="font-semibold capitalize">{billingPeriod}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-info/10 border border-info rounded-lg">
                      <p className="text-sm text-info">
                        ⚡ Demo Mode: Payment integration (Razorpay) would be implemented here in production.
                      </p>
                    </div>

                    <Button size="lg" className="w-full" onClick={handleSubmit}>
                      Complete Order - {CURRENCIES[currency].symbol}{total.toFixed(2)}
                    </Button>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  {currentStep > 1 && (
                    <Button variant="outline" onClick={handleBack}>
                      Back
                    </Button>
                  )}
                  {currentStep < 4 && (
                    <Button onClick={handleNext} className="ml-auto">
                      Continue
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {domainType === "new" && domainName && (
                    <div className="flex justify-between text-sm">
                      <span className="text-text-gray">Domain</span>
                      <span className="font-semibold">
                        {CURRENCIES[currency].symbol}{domainPrice.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-text-gray">{plan.name} Plan</span>
                    <span className="font-semibold">
                      {CURRENCIES[currency].symbol}{planPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="pt-2 border-t flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-primary">
                      {CURRENCIES[currency].symbol}{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-2 text-xs text-text-gray">
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                    <span>30-day money-back guarantee</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                    <span>24/7 customer support</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                    <span>99.9% uptime SLA</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
