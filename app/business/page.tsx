import { PlanPage } from "@/components/marketing/plan-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Plan - ZenMail Business Email Hosting",
  description: "Ideal for growing businesses. Get 25 email accounts with 50GB storage from ₹39/month.",
};

export default function BusinessPage() {
  return <PlanPage planId="BUSINESS" />;
}
