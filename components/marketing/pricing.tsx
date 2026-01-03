"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PLANS, CURRENCIES, type CurrencyCode } from "@/lib/constants";

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = React.useState<"monthly" | "annual">("monthly");
  const [currency, setCurrency] = React.useState<CurrencyCode>("INR");

  return (
    <section className="py-20 bg-background-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-dark mb-4">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your business. No hidden fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                billingPeriod === "monthly"
                  ? "bg-primary text-white"
                  : "bg-white text-text-dark hover:bg-background-gray"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annual")}
              className={`px-6 py-2 rounded-lg font-semibold transition-all relative ${
                billingPeriod === "annual"
                  ? "bg-primary text-white"
                  : "bg-white text-text-dark hover:bg-background-gray"
              }`}
            >
              Annual
              <span className="absolute -top-2 -right-2 bg-success text-white text-xs px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>

          {/* Currency Selector */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-text-gray">Currency:</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded-lg border border-border bg-white px-3 py-1 text-sm font-medium text-text-dark focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.entries(CURRENCIES).map(([code, { symbol }]) => (
                <option key={code} value={code}>
                  {symbol} {code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {Object.values(PLANS).map((plan) => {
            const price = plan.prices[currency][billingPeriod];
            const currencySymbol = CURRENCIES[currency].symbol;

            return (
              <Card
                key={plan.id}
                hover
                className={`relative ${
                  plan.popular
                    ? "border-2 border-primary shadow-xl scale-105"
                    : "border border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge variant="default" className="flex items-center gap-1 px-4 py-1.5">
                      <Star className="h-3 w-3 fill-current" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-base">
                    {plan.description}
                  </CardDescription>
                  <div className="mt-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-text-dark">
                        {currencySymbol}{price}
                      </span>
                      <span className="text-text-gray ml-2">
                        /{billingPeriod === "monthly" ? "mo" : "yr"}
                      </span>
                    </div>
                    {billingPeriod === "annual" && (
                      <p className="text-sm text-success mt-2">
                        Save {currencySymbol}
                        {(plan.prices[currency].monthly * 12 - plan.prices[currency].annual).toFixed(2)} per year
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="pb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-text-gray">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Link href={`/checkout?plan=${plan.id}`} className="w-full">
                    <Button
                      size="lg"
                      variant={plan.popular ? "default" : "outline"}
                      className="w-full"
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-text-gray">
            All plans include a 30-day money-back guarantee. Need more?{" "}
            <Link href="/enterprise" className="text-primary hover:underline font-semibold">
              Contact us for custom enterprise plans
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
