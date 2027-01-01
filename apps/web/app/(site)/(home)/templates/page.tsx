import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { TemplateGallery } from "@/components/templates/template-gallery";
import { TemplateRow } from "@/components/templates/template-row";
import { TemplatesHero } from "@/components/templates/templates-hero";
import { HOME_CRUMB, pageJsonLd, pageMetadata } from "@/lib/seo";
import {
  isDashboardKit,
  isWebsiteTemplate,
  SITE_TEMPLATES,
  TEMPLATE_FILTERS,
  templateFilters,
} from "@/lib/site-templates";
import { templateHeading } from "@/lib/template-seo";

const KIT_COUNT = SITE_TEMPLATES.filter(isDashboardKit).length;
const LANDING_COUNT = SITE_TEMPLATES.filter(isWebsiteTemplate).length;

const DESCRIPTION = `${LANDING_COUNT} Next.js website templates for SaaS, AI, agencies, and portfolios, and ${KIT_COUNT} dashboard templates, built with React and Tailwind CSS.`;

export const metadata: Metadata = pageMetadata({
  title: "Next.js website templates and dashboards",
  description: DESCRIPTION,
  path: "/templates",
  markdown: true,
});

export default function TemplatesPage() {
  return (
    <main className="flex flex-1 flex-col pb-16 md:pb-24">
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          name: "Next.js website templates and dashboards",
          description: DESCRIPTION,
          crumbs: [HOME_CRUMB, { name: "Templates", path: "/templates" }],
          items: SITE_TEMPLATES.map((template) => ({
            name: templateHeading(template),
            path: `/templates/${template.slug}`,
          })),
        })}
      />
      <TemplatesHero kits={KIT_COUNT} landings={LANDING_COUNT} />

      <section className="relative w-full scroll-mt-28" id="templates">
        <TemplateGallery
          filters={TEMPLATE_FILTERS}
          items={SITE_TEMPLATES.map((template) => ({
            slug: template.slug,
            filters: templateFilters(template),
            row: <TemplateRow template={template} />,
          }))}
        />
      </section>
    </main>
  );
}
