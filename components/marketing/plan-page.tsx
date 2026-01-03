import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PlanId } from "@/lib/constants";
import { PLANS, CURRENCIES } from "@/lib/constants";

interface PlanPageProps {
  planId: PlanId;
}

export function PlanPage({ planId }: PlanPageProps) {
  const plan = PLANS[planId];
  const currency = "INR"; // Default currency, can be made dynamic

  return (
    <div className="min-h-screen bg-background-gray">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-white to-background-gray py-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl float-animation" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl float-animation-slow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {plan.popular && (
              <Badge variant="default" className="mb-4">
                Most Popular Plan
              </Badge>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-dark mb-6">
              {plan.name} <span className="gradient-text">Plan</span>
            </h1>

            <p className="text-xl text-text-gray max-w-3xl mx-auto mb-8">
              {plan.description}
            </p>

            <div className="flex items-baseline justify-center mb-8">
              <span className="text-5xl font-bold text-text-dark">
                {CURRENCIES[currency].symbol}{plan.prices[currency].monthly}
              </span>
              <span className="text-xl text-text-gray ml-2">/month</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={`/checkout?plan=${plan.id}`}>
                <Button size="xl">
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/tools/dmarc">
                <Button size="xl" variant="outline">
                  Try Free Tools
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              What's Included
            </h2>
            <p className="text-lg text-text-gray">
              Everything you need to run professional business email
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>{plan.name} Features</CardTitle>
                <CardDescription>
                  All features included in this plan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-base text-text-dark">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-background-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Compare Plans
            </h2>
            <p className="text-lg text-text-gray">
              Choose the right plan for your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {Object.values(PLANS).map((p) => (
              <Card
                key={p.id}
                hover
                className={`${
                  p.id.toUpperCase() === planId ? "border-2 border-primary" : ""
                }`}
              >
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{p.name}</CardTitle>
                  <CardDescription>{p.description}</CardDescription>
                  <div className="mt-4">
                    <div className="text-3xl font-bold text-text-dark">
                      {CURRENCIES[currency].symbol}{p.prices[currency].monthly}
                    </div>
                    <div className="text-sm text-text-gray">/month</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Link href={`/${p.id}`} className="block">
                    <Button
                      variant={p.id === planId ? "default" : "outline"}
                      className="w-full"
                    >
                      {p.id === planId ? "Current Plan" : "View Details"}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "Can I upgrade or downgrade my plan later?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, debit cards, and UPI payments through our secure payment gateway.",
              },
              {
                q: "Is there a setup fee?",
                a: "No, there are no setup fees. You only pay for the plan you choose.",
              },
              {
                q: "What's your refund policy?",
                a: "We offer a 30-day money-back guarantee. If you're not satisfied, we'll refund your payment in full.",
              },
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-gray">{faq.a}</p>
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
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Join thousands of businesses using ZenMail for their email hosting
          </p>
          <Link href={`/checkout?plan=${plan.id}`}>
            <Button size="xl" variant="secondary">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
