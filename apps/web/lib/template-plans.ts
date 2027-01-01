import { SINGLE_TEMPLATE_PRICES } from "@/lib/service-pricing";
import {
  isDashboardKit,
  isDirectTemplate,
  isProTemplate,
  isSoldAlone,
  SITE_TEMPLATES,
  type SiteTemplate,
  templatePartsLabel,
  templateSalePrice,
} from "@/lib/site-templates";
import { TEMPLATE_PACK_PRICE, TEMPLATE_PACK_SIZE } from "@/lib/template-pack";
import { priceAt } from "@/lib/template-sale";

/*
 * The websites and dashboards sold one by one or three at a time, for
 * /pricing and the checkout. Each one's price is in `lib/site-templates.ts`,
 * and the 3-pack's price and rules are in `lib/template-pack.ts`.
 */

/** Every dashboard sold at the checkout here, in the template list's order. */
export const DASHBOARD_KITS = SITE_TEMPLATES.filter(
  (template) => isDashboardKit(template) && !isDirectTemplate(template),
);

/**
 * Every website and dashboard sold at the checkout here. The ones with a Dodo
 * checkout of their own (`checkoutUrl`) are bought from their own pages.
 */
export const SINGLE_PRODUCTS = SITE_TEMPLATES.filter(
  (template) =>
    !isDirectTemplate(template) &&
    (isDashboardKit(template) || isSoldAlone(template)),
);

/** The ones that come with free maintenance and help moving data. */
export const CARE_COUNT = SINGLE_PRODUCTS.filter(
  (template) => template.soloOnly,
).length;

/** The websites sold on their own that Cortexcn Pro includes too. */
export const ALSO_IN_PRO = SINGLE_PRODUCTS.filter(isProTemplate);

const PRICES = SINGLE_PRODUCTS.map((template) => template.price);

// The range is written out in service-pricing.ts, which the browser loads
// without the template list. This keeps the two the same.
if (
  Math.min(...PRICES) !== SINGLE_TEMPLATE_PRICES.from ||
  Math.max(...PRICES) !== SINGLE_TEMPLATE_PRICES.to
) {
  throw new Error(
    `SINGLE_TEMPLATE_PRICES in lib/service-pricing.ts should be ${Math.min(...PRICES)} to ${Math.max(...PRICES)}.`,
  );
}

/**
 * The most a pack can save: the three dearest, less the pack's price. Worked
 * out at what they cost when the site is built, so a sale makes it smaller.
 */
export const MOST_SAVED =
  SINGLE_PRODUCTS.map((template) => priceAt(template))
    .sort((a, b) => b - a)
    .slice(0, TEMPLATE_PACK_SIZE)
    .reduce((sum, price) => sum + price, 0) - TEMPLATE_PACK_PRICE;

/** One card in the picker on /pricing. */
export interface PickerItem {
  slug: string;
  name: string;
  price: number;
  /** What it costs while the sale is on. */
  sale?: number;
  /** What it is for, in a line. */
  line: string;
  /** "22 pages" */
  parts: string;
  /** Comes with free maintenance and help moving data. */
  care: boolean;
  dashboard: boolean;
  image: SiteTemplate["screenshots"]["card"];
}

/** Shorter than the templates' own summaries, to compare them at a glance. */
const LINES: Record<string, string> = {
  treadle: "For a firm that builds AI agents for office work.",
  switchgrass: "For software that finds land where the power grid has room.",
  counterfoil: "For software that answers quote requests and follows them up.",
  shiplap:
    "For software that checks building plans before they go to the city.",
  "pennyweight-dashboard":
    "A spending dashboard for teams where people and AI agents both buy things.",
  windowseat: "For software that takes the paperwork off senior living homes.",
  shimstock:
    "For teams that build hardware, with a drone that assembles as you scroll.",
  pennyweight:
    "For a company spending product with cards for people and AI agents.",
  makegood: "For an AI agent that wins back denied health insurance claims.",
  plumbline: "For a product that tracks what AI agent runs cost.",
  holdfast: "For an AI security product, with case studies and articles.",
  quayside: "For AI agents that run a freight back office.",
  crumbtrail: "For a company memory product, with three home page styles.",
  heardline: "Client feedback and follow-ups for therapy practices.",
  tansy: "Income, spending, budgets, savings goals, and bills.",
  florin: "Invoices, estimates, payment links, payouts, and reports.",
  "project-dashboard-kit":
    "Deadline forecasts, a kanban board, a timeline, and workload.",
  "trading-dashboard-kit":
    "Live candlesticks, an order book, a heatmap, and a screener.",
  "people-dashboard-kit": "Check-ins, time off, onboarding, and timesheets.",
  ringwise: "Live calls, transcripts, campaigns, and leads.",
  quire: "Collections, review dates, doc tasks, and releases.",
};

export const PICKER_ITEMS: PickerItem[] = SINGLE_PRODUCTS.map((template) => ({
  slug: template.slug,
  name: template.name,
  price: template.price,
  sale: templateSalePrice(template),
  line: LINES[template.slug] ?? `${template.summary}.`,
  parts: templatePartsLabel(template),
  care: template.soloOnly === true,
  dashboard: isDashboardKit(template),
  image: template.screenshots.card,
}));
