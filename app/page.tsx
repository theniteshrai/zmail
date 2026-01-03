import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { Pricing } from "@/components/marketing/pricing";
import { ToolsSection } from "@/components/marketing/tools-section";
import { CTA } from "@/components/marketing/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <ToolsSection />
      <CTA />
    </>
  );
}
