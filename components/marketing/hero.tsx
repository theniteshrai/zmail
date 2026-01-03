"use client";

import Link from "next/link";
import { ArrowRight, Mail, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-white to-background-gray py-20 sm:py-32">
      {/* Floating Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl float-animation" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl float-animation-slow" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-dark/20 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary mb-6 fade-in">
            <Zap className="mr-2 h-4 w-4" />
            Trusted by 10,000+ businesses worldwide
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-dark mb-6 fade-in">
            Enterprise Email Hosting
            <br />
            <span className="gradient-text">Made Simple</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto max-w-3xl text-lg sm:text-xl text-text-gray mb-10 fade-in">
            Professional business email with advanced security, 99.9% uptime guarantee,
            and 24/7 expert support. Get started in minutes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 fade-in">
            <Link href="/checkout">
              <Button size="xl" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/tools/dmarc">
              <Button size="xl" variant="outline" className="w-full sm:w-auto">
                Try Security Tools
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-text-gray fade-in">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              <span>99.9% Uptime</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Hero Image/Mockup */}
        <div className="mt-20 scale-in">
          <div className="relative mx-auto max-w-5xl">
            <div className="rounded-2xl bg-white shadow-2xl p-8 border border-border">
              {/* Email Interface Mockup */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-dark">Your Business Email</p>
                      <p className="text-sm text-text-gray">hello@yourbusiness.com</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-error"></div>
                    <div className="h-3 w-3 rounded-full bg-warning"></div>
                    <div className="h-3 w-3 rounded-full bg-success"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1 space-y-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-lg bg-background-gray hover:bg-secondary-dark transition-colors cursor-pointer"
                      >
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-primary-light/20"></div>
                        <div className="flex-1">
                          <div className="h-3 w-24 bg-text-light/30 rounded mb-2"></div>
                          <div className="h-2 w-32 bg-text-light/20 rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="md:col-span-2 p-6 rounded-lg bg-background-gray">
                    <div className="space-y-4">
                      <div className="h-4 w-3/4 bg-text-light/30 rounded"></div>
                      <div className="h-3 w-full bg-text-light/20 rounded"></div>
                      <div className="h-3 w-full bg-text-light/20 rounded"></div>
                      <div className="h-3 w-2/3 bg-text-light/20 rounded"></div>
                      <div className="mt-6 pt-6 border-t border-border">
                        <div className="h-3 w-1/2 bg-text-light/20 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
