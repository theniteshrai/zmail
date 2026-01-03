import { PlanPage } from "@/components/marketing/plan-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Startup Plan - ZenMail Business Email Hosting",
  description: "Perfect for small businesses and startups. Get 5 email accounts with 10GB storage from ₹9/month.",
};

export default function StartupPage() {
  return <PlanPage planId="STARTUP" />;
}
