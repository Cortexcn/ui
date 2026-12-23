import { BLOCK_CATEGORIES } from "@/blocks/categories";
import { COMPONENT_GROUPS } from "@/lib/component-families";
import { isProItem } from "@/lib/pro";
import {
  formatUsd,
  type PlanAction,
  PRO_LICENSE_PRICE,
  PRO_LICENSE_REGULAR_PRICE,
} from "@/lib/service-pricing";
import { PRO_CHECKOUT_URL } from "@/lib/site-config";
import {
  isProTemplate,
  isSoldAlone,
  SITE_TEMPLATES,
} from "@/lib/site-templates";

/*
 * The Cortexcn Pro license shown on /pricing, and the counts the Pro
 * pages quote. Every count comes from the docs sidebar, the block
 * categories, and the template list, so the copy stays true as they grow.
 */

const CHART_SLUGS =
  COMPONENT_GROUPS.find((group) => group.category === "charts")?.slugs ?? [];

const BLOCK_SLUGS: string[] = BLOCK_CATEGORIES.flatMap(
  (category) => category.blocks,
);

/**
 * The website templates Pro includes. The `soloOnly` ones and the dashboards
 * (`lib/template-plans.ts`) are not among them: they sell on their own.
 */
export const PRO_TEMPLATES = SITE_TEMPLATES.filter(isProTemplate);

/** The ones with a checkout of their own, with Pro or only that way. */
export const SINGLE_TEMPLATES = SITE_TEMPLATES.filter(isSoldAlone);

/** Every paid website template, however it is sold. */
export const PAID_TEMPLATES = SITE_TEMPLATES.filter(
  (template) => isProTemplate(template) || isSoldAlone(template),
);

/** The four landing page templates the Pro page shows, in its order. */
const FEATURED_TEMPLATE_SLUGS = [
  "data-checks",
  "team-workspace",
  "simplistic-saas",
  "ai-infra",
];

export const PRO_FEATURED_TEMPLATES = FEATURED_TEMPLATE_SLUGS.flatMap(
  (slug) => PRO_TEMPLATES.find((template) => template.slug === slug) ?? [],
);

export const PRO_COUNTS = {
  charts: CHART_SLUGS.length,
  blocks: BLOCK_SLUGS.filter((slug) => isProItem(slug)).length,
  templates: PRO_TEMPLATES.length,
};

/** The Cortex family: motion components such as Gooey Nav and Number Ticker. */
const MOTION_COUNT =
  COMPONENT_GROUPS.find((group) => group.category === "cortex")?.slugs.length ??
  0;

export interface ProLicense {
  name: string;
  summary: string;
  /** In US dollars, paid once. */
  price: number;
  /** Shown struck through beside the price, when set. */
  regularPrice?: number;
  /** The line under the price. */
  priceNote: string;
  /** The line above the feature list. */
  featuresHeading: string;
  features: string[];
  /** The part of `features` that says what is in it, for /pricing. */
  included: string[];
  action: PlanAction;
}

/** What Pro covers, in the order the pages list it. */
const PRO_CONTENT = [
  `${PRO_COUNTS.charts} premium charts and ${PRO_COUNTS.blocks} premium blocks`,
  `${MOTION_COUNT} motion components for micro-interactions`,
  `${PRO_COUNTS.templates} complete website templates, ready to launch`,
];

const FUTURE_LINE = "Every future Pro release, at no extra cost";
const PEOPLE_LINE = "One purchase covers you and the people you work with";
const PROJECTS_LINE = "Unlimited personal, commercial, and client projects";

/**
 * Cortexcn Pro, the one license there is. Its checkout and stored purchases
 * keep the ID `hobby`, its first name.
 */
export const PRO_LICENSE: ProLicense = {
  name: "Cortexcn Pro",
  summary:
    "Every Pro chart, component, block, and website template, for side projects, your own products, and client work.",
  price: PRO_LICENSE_PRICE,
  regularPrice: PRO_LICENSE_REGULAR_PRICE,
  priceNote: "Paid once, lifetime access",
  featuresHeading: "Pro includes:",
  features: [
    ...PRO_CONTENT,
    PEOPLE_LINE,
    PROJECTS_LINE,
    "Updates to everything in Pro, for life",
    FUTURE_LINE,
    "MCP access for Claude Code, Codex, Cursor, Devin, and other agents",
    "Ready-made AI prompts for Claude Code, Codex, Cursor, Lovable, and v0",
    "A private Discord community for license holders",
    "Support replies within 48 hours",
    "Copy and paste, or install with one command",
    "Made with Next.js, React, Tailwind CSS, and Motion",
  ],
  included: [...PRO_CONTENT, FUTURE_LINE, PEOPLE_LINE],
  action: {
    label: `Buy Pro: ${formatUsd(PRO_LICENSE_PRICE)}`,
    href: PRO_CHECKOUT_URL,
  },
};
