import { BLOCK_CATEGORIES } from "@/blocks/categories";
import { BLOCK_METAS } from "@/blocks/metas";
import { AI_PATH } from "@/lib/ai-page";
import {
  CATALOG_COUNTS,
  CHART_BLOCK_CATEGORIES,
  PAGE_BLOCK_CATEGORIES,
} from "@/lib/catalog-counts";
import { CHANGELOG } from "@/lib/changelog";
import { COMPONENT_GROUPS } from "@/lib/component-families";
import { PRO_PATH } from "@/lib/pro";
import { PRICING_PATH } from "@/lib/site-config";
import { isDashboardKit, SITE_TEMPLATES } from "@/lib/site-templates";
import { SITE_URL, STUDIO_URL } from "@/lib/site-url";
import { source } from "@/lib/source";
import { SPONSOR_SECTION_ID } from "@/lib/sponsors";

/*
 * Everything the library holds, for the footer's columns: every original,
 * block, chart, AI block, template, and kit by name, each group closing on a
 * link to all of it. Built from the docs sidebars, the block categories, and
 * the template list, so new work shows up here with no extra step.
 */

export interface CatalogLink {
  label: string;
  href: string;
  /** Shipped in the last week of releases, per the changelog. */
  isNew?: boolean;
}

export interface CatalogGroup {
  title: string;
  links: CatalogLink[];
  /** The closing "All ..." link. */
  all?: CatalogLink;
}

/** One footer column: one or more groups, stacked. */
export type CatalogColumn = CatalogGroup[];

/** Releases this close to the newest one mark their items New. */
const NEW_WINDOW_DAYS = 7;
const DAY_MS = 86_400_000;

const newestRelease = CHANGELOG[0] ? Date.parse(CHANGELOG[0].date) : 0;

const NEW_HREFS = new Set(
  CHANGELOG.filter(
    (release) =>
      newestRelease - Date.parse(release.date) <= NEW_WINDOW_DAYS * DAY_MS,
  ).flatMap((release) => release.items.map((item) => item.href)),
);

function catalogLink(label: string, href: string): CatalogLink {
  return { label, href, isNew: NEW_HREFS.has(href) };
}

/** A docs family's pages, A to Z, named as each page is. */
function familyLinks(category: string): CatalogLink[] {
  const group = COMPONENT_GROUPS.find((family) => family.category === category);
  if (!group) {
    return [];
  }
  return group.slugs
    .flatMap((slug) => {
      const page = source.getPage([category, slug]);
      const title = page?.data.title;
      return page && title ? [catalogLink(title, page.url)] : [];
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

/** Every block in the given categories, in the gallery's order. */
function blockLinks(categories: string[]): CatalogLink[] {
  return BLOCK_CATEGORIES.filter((category) =>
    categories.includes(category.slug),
  ).flatMap((category) =>
    category.blocks.map((slug) =>
      catalogLink(BLOCK_METAS[slug].name, `/blocks/${category.slug}/${slug}`),
    ),
  );
}

const TOTAL_BLOCKS = BLOCK_CATEGORIES.reduce(
  (count, category) => count + category.blocks.length,
  0,
);

/** Kits are listed under "Dashboard kits", so their names drop the suffix. */
const KIT_SUFFIX_RE = / Dashboard Kit$/;

const KITS = SITE_TEMPLATES.filter(isDashboardKit);
const WEBSITE_TEMPLATES = SITE_TEMPLATES.filter(
  (template) => !isDashboardKit(template),
);

export const FOOTER_CATALOG: CatalogColumn[] = [
  [
    {
      title: "Components",
      links: [...familyLinks("cortex"), ...familyLinks("backgrounds")],
      all: {
        label: `All ${CATALOG_COUNTS.components} shadcn/ui components`,
        href: "/docs/components",
      },
    },
  ],
  [
    {
      title: "Blocks",
      links: blockLinks(PAGE_BLOCK_CATEGORIES),
      all: { label: `All ${TOTAL_BLOCKS} blocks`, href: "/blocks" },
    },
  ],
  [
    {
      title: "Charts",
      links: familyLinks("charts"),
      all: { label: `All ${CATALOG_COUNTS.charts} charts`, href: "/charts" },
    },
    {
      title: "Chart blocks",
      links: BLOCK_CATEGORIES.filter((category) =>
        CHART_BLOCK_CATEGORIES.includes(category.slug),
      ).map((category) => ({
        label: category.name,
        href: `/blocks?category=${category.slug}`,
      })),
    },
  ],
  [
    {
      title: "AI",
      links: blockLinks(["ai-assistant"]),
      all: { label: "All AI blocks", href: AI_PATH },
    },
    {
      title: "Templates",
      links: WEBSITE_TEMPLATES.map((template) =>
        catalogLink(template.name, `/templates/${template.slug}`),
      ),
      all: {
        label: `All ${WEBSITE_TEMPLATES.length} templates`,
        href: "/templates",
      },
    },
  ],
  [
    {
      title: "Dashboard kits",
      links: KITS.map((kit) =>
        catalogLink(
          kit.name.replace(KIT_SUFFIX_RE, ""),
          `/templates/${kit.slug}`,
        ),
      ),
      all: { label: `All ${KITS.length} kits`, href: "/dashboard-kits" },
    },
    {
      title: "Resources",
      links: [
        { label: "Installation", href: "/docs/installation" },
        { label: "MCP server", href: "/mcp-server" },
        { label: "Changelog", href: "/changelog" },
        { label: "Sponsors", href: `${SITE_URL}/#${SPONSOR_SECTION_ID}` },
        { label: "Registry index", href: "/r/registry.json" },
        { label: "llms.txt", href: "/llms.txt" },
      ],
    },
  ],
  [
    {
      title: "Pricing",
      links: [
        { label: "Cortexcn Pro", href: PRO_PATH },
        { label: "Every price", href: PRICING_PATH },
        { label: "Custom work", href: `${STUDIO_URL}/custom` },
      ],
    },
    {
      title: "Studio",
      links: [
        { label: "Cortexcn Studio", href: `${STUDIO_URL}/` },
        { label: "Services", href: `${STUDIO_URL}/services` },
        { label: "Client work", href: `${STUDIO_URL}/work` },
        { label: "Start a project", href: `${STUDIO_URL}/contact` },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: `${SITE_URL}/privacy` },
        { label: "Terms", href: `${SITE_URL}/terms` },
        { label: "Refunds", href: `${SITE_URL}/refunds` },
      ],
    },
  ],
];
