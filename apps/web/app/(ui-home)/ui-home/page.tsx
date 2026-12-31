import { JsonLd } from "@/components/seo/json-ld";
import { CtaSection } from "@/components/ui-home/cta-section";
import { CustomWorkSection } from "@/components/ui-home/custom-work-section";
import { FaqSection } from "@/components/ui-home/faq-section";
import { FeaturesSection } from "@/components/ui-home/features-section";
import { HeroSection } from "@/components/ui-home/hero-section";
import { HomeMcpSection } from "@/components/ui-home/home-mcp-section";
import { HomeNextSection } from "@/components/ui-home/home-next-section";
import { HomeProductsSection } from "@/components/ui-home/home-products-section";
import { InsightsSection } from "@/components/ui-home/insights-section";
import { SponsorSection } from "@/components/ui-home/sponsor-section";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { LIBRARY_HOME_ROUTE } from "@/lib/site-url";

/** The Insights section's traffic numbers refresh every 30 minutes. */
export const revalidate = 1800;

export const metadata = pageMetadata({
  title:
    "Cortexcn: components, blocks, charts, and dashboard kits for shadcn/ui",
  description:
    "Ready-made UI for landing pages and dashboards: components, blocks, charts, AI interfaces, dashboard kits, and website templates for shadcn/ui. Install them with the shadcn CLI or your AI agent, and own the code.",
  path: LIBRARY_HOME_ROUTE,
  absoluteTitle: true,
  image: { title: "Landing pages and dashboards, one prompt away." },
});

/**
 * The home page: what Cortexcn makes, as painted cards that open each
 * product line's page, then the agent setup and the rest. The product line
 * showcases (`home-components-section.tsx` and its five siblings), the use
 * cases, and the quality sections are kept in their files to bring back.
 */
export default function LibraryHomePage() {
  return (
    <main className="flex flex-col">
      <JsonLd data={homeJsonLd()} />
      <HeroSection />
      <HomeProductsSection />
      <HomeMcpSection />
      <HomeNextSection />
      <FeaturesSection />
      <InsightsSection />
      <SponsorSection />
      <CustomWorkSection source="home" />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
