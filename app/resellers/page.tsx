"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, DollarSign, Users, TrendingUp, Headphones, Shield, Zap, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RESELLER } from "@/lib/constants";

export default function ResellersPage() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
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
              Become a <span className="gradient-text">ZenMail Reseller</span>
            </h1>
            <p className="text-xl text-text-gray max-w-3xl mx-auto mb-8">
              Earn {RESELLER.COMMISSION_RATE * 100}% commission on every sale. Join our growing network of resellers
              and grow your business with enterprise-grade email hosting.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="#apply">
                <Button size="xl">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#benefits">
                <Button size="xl" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {RESELLER.COMMISSION_RATE * 100}%
                  </div>
                  <div className="text-sm text-text-gray">Commission Rate</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-text-gray">Partner Support</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    ₹{RESELLER.PAYMENT_THRESHOLD}
                  </div>
                  <div className="text-sm text-text-gray">Min Payout</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Why Partner With Us?
            </h2>
            <p className="text-lg text-text-gray">
              Everything you need to build a successful email hosting business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: DollarSign,
                title: "High Commission",
                description: `Earn ${RESELLER.COMMISSION_RATE * 100}% commission on all sales. Monthly payouts directly to your account.`,
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: Users,
                title: "White Label Solution",
                description: "Fully branded control panel and email interface with your company logo and colors.",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: TrendingUp,
                title: "Recurring Revenue",
                description: "Earn ongoing commissions from subscription renewals, building passive income.",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: Headphones,
                title: "Dedicated Support",
                description: "Priority support for you and your customers. We handle the technical details.",
                color: "from-orange-500 to-red-500",
              },
              {
                icon: Shield,
                title: "Enterprise Grade",
                description: "Offer your customers the same quality infrastructure used by Fortune 500 companies.",
                color: "from-teal-500 to-cyan-500",
              },
              {
                icon: Zap,
                title: "Instant Activation",
                description: "Get started immediately. No lengthy approval process or minimum commitments.",
                color: "from-indigo-500 to-blue-500",
              },
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} hover>
                  <CardHeader>
                    <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${benefit.color}`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              How It Works
            </h2>
            <p className="text-lg text-text-gray">
              Start earning in 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Apply",
                description: "Fill out the application form below. Get approved instantly.",
              },
              {
                step: "2",
                title: "Setup",
                description: "Access your reseller dashboard and configure your branding.",
              },
              {
                step: "3",
                title: "Sell",
                description: "Start selling email hosting to your customers with your pricing.",
              },
              {
                step: "4",
                title: "Earn",
                description: "Receive monthly commission payments directly to your account.",
              },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Reseller Features
            </h2>
            <p className="text-lg text-text-gray">
              Powerful tools to manage your email hosting business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Full API access for automation",
              "Real-time analytics dashboard",
              "Custom pricing control",
              "Automated billing system",
              "Customer management portal",
              "Marketing materials provided",
              "Technical documentation",
              "Partner training program",
              "Co-branding opportunities",
              "Priority technical support",
              "Monthly performance reports",
              "Dedicated account manager",
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-base text-text-dark">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply" className="py-20 bg-background-gray">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Apply to Become a Reseller
            </h2>
            <p className="text-lg text-text-gray">
              Fill out the form below and we'll get back to you within 24 hours
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Reseller Application</CardTitle>
              <CardDescription>
                Tell us about yourself and your business
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />

                <Input
                  label="Company Name"
                  type="text"
                  placeholder="Acme Inc."
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+91 1234567890"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />

                <Textarea
                  label="Tell us about your business"
                  placeholder="Describe your business and why you want to become a reseller..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />

                <Button type="submit" size="lg" className="w-full">
                  Submit Application
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-sm text-text-gray text-center">
                  By submitting this form, you agree to our{" "}
                  <Link href="/terms" className="text-primary hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Earning?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Join hundreds of successful resellers already earning with ZenMail
          </p>
          <a href="#apply">
            <Button size="xl" variant="secondary">
              Apply Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
