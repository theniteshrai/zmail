import { PlanPage } from "@/components/marketing/plan-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise Plan - ZenMail Business Email Hosting",
  description: "For large organizations. Get unlimited email accounts with 100GB storage from ₹79/month.",
};

export default function EnterprisePage() {
  return <PlanPage planId="ENTERPRISE" />;
}
