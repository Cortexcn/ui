import type { MetadataRoute } from "next";
import { BLOCK_CATEGORIES } from "@/blocks/categories";
import { validChartSlugs } from "@/components/charts/chart-slugs";
import { CHANGELOG } from "@/lib/changelog";
import PAGE_DATES from "@/lib/page-dates.json";
import { SITE_TEMPLATES } from "@/lib/site-templates";
import {
  canonicalUrlFor,
  DOCS_URL,
  SITE_URL,
  STUDIO_URL,
} from "@/lib/site-url";
import { source } from "@/lib/source";
import { WORK } from "@/lib/work";

/*
 * Every indexable page, at its canonical URL: the components home, Pro, and
 * the legal pages on www.cortexcn.dev; the free library (docs, blocks, and
 * charts) on ui.cortexcn.dev; and Cortexcn Studio on studio.cortexcn.dev.
 * All three hosts belong to the same Search Console domain property, and
 * each host's robots.txt names this sitemap, so one sitemap can list them
 * all. Redirects such as /charts, /playground, and ui.cortexcn.dev/ are left
 * out. `lastmod` is the day the page's own content last changed, from
 * lib/page-dates.json, which scripts/page-dates.mjs writes from the repository
 * history: Google only trusts the date while it is accurate, so a page without
 * a known date gets none.
 */
const DATES: Record<string, string> = PAGE_DATES;

/** The newest of these days, or none when no day is known. */
function newest(...days: (string | undefined)[]): string | undefined {
  return days.reduce((a, b) => (b && (!a || b > a) ? b : a), undefined);
}

const NEWEST_TEMPLATE = SITE_TEMPLATES.reduce(
  (newest, { updated }) => (updated > newest ? updated : newest),
  "",
);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: DATES["/ui-home"],
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/pro`,
      lastModified: DATES["/pro"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ai`,
      lastModified: DATES["/ai"],
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: DATES["/pricing"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${DOCS_URL}/blocks`,
      lastModified: DATES["/blocks"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${DOCS_URL}/changelog`,
      lastModified: CHANGELOG[0]?.date,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    { url: `${DOCS_URL}/new`, changeFrequency: "daily", priority: 0.7 },
    {
      url: `${DOCS_URL}/mcp-server`,
      lastModified: DATES["/mcp-server"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${STUDIO_URL}/`,
      lastModified: DATES["/"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${STUDIO_URL}/services`,
      lastModified: DATES["/services"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${STUDIO_URL}/pricing`,
      lastModified: DATES["/studio-pricing"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${STUDIO_URL}/custom`,
      lastModified: DATES["/custom"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${STUDIO_URL}/work`,
      lastModified: DATES["/work"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...WORK.map((study) => ({
      url: `${STUDIO_URL}/work/${study.slug}`,
      lastModified: DATES["/work"],
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${STUDIO_URL}/about`,
      lastModified: DATES["/about"],
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${STUDIO_URL}/contact`,
      lastModified: DATES["/contact"],
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: DATES["/privacy"],
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: DATES["/terms"],
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refunds`,
      lastModified: DATES["/refunds"],
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${DOCS_URL}/templates`,
      lastModified: NEWEST_TEMPLATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${DOCS_URL}/dashboard-kits`,
      lastModified: DATES["/dashboard-kits"],
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${DOCS_URL}/design-systems`,
      lastModified: DATES["/design-systems"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = BLOCK_CATEGORIES.map(
    (category) => ({
      url: `${DOCS_URL}/blocks/${category.slug}`,
      lastModified: DATES.categories,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }),
  );

  // One page per block.
  const blockRoutes: MetadataRoute.Sitemap = BLOCK_CATEGORIES.flatMap(
    (category) =>
      category.blocks.map((block) => ({
        url: `${DOCS_URL}/blocks/${category.slug}/${block}`,
        lastModified: DATES[`block:${block}`],
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  );

  const templateRoutes: MetadataRoute.Sitemap = SITE_TEMPLATES.map(
    (template) => ({
      url: `${DOCS_URL}/templates/${template.slug}`,
      lastModified: newest(template.updated, DATES.templates),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }),
  );

  const chartRoutes: MetadataRoute.Sitemap = validChartSlugs.map((slug) => ({
    url: `${DOCS_URL}/charts/${slug}`,
    lastModified: DATES.charts,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const docRoutes: MetadataRoute.Sitemap = source
    .getPages()
    .map((page) => ({
      url: canonicalUrlFor(page.url),
      lastModified: DATES[page.url],
      changeFrequency: "weekly" as const,
      priority: page.url === "/docs" ? 0.9 : 0.8,
    }))
    .sort((a, b) => a.url.localeCompare(b.url));

  return [
    ...pages,
    ...categoryRoutes,
    ...blockRoutes,
    ...templateRoutes,
    ...chartRoutes,
    ...docRoutes,
  ];
}
