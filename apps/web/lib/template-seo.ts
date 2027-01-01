import {
  isDashboardKit,
  isFreeTemplate,
  isPageSection,
  isProTemplate,
  isSoldAlone,
  SITE_TEMPLATES,
  type SiteTemplate,
  templatePriceLabel,
} from "@/lib/site-templates";

/*
 * How each template reads in search results. People search for what a
 * template is, such as "AI agency website template", and not for its name, so
 * the kind comes first in the title and the name after it. Every line here
 * says only what the template has; the price is added from its listing.
 */

interface TemplateSearch {
  /** What it is, as people search for it. The name follows in the title. */
  kind: string;
  /** What it holds, in one or two sentences. The price follows. */
  text: string;
}

const TEMPLATE_SEARCH: Record<string, TemplateSearch> = {
  rudmark: {
    kind: "AI company website template, Next.js",
    text: "A 31-page Next.js website for an AI or data company: product pages, customer stories, research, pricing, and docs.",
  },
  "follow-section": {
    kind: "Sticky product tour section, React",
    text: "A product tour section for React and Tailwind CSS: the list stays in view while three product windows scroll by.",
  },
  "keyring-section": {
    kind: "Dark feature section, React",
    text: "A dark feature section for React and Tailwind CSS: four cards with line drawings that light up under the pointer.",
  },
  "bento-section": {
    kind: "Interactive grid section, React",
    text: "A bento grid section for React and Tailwind CSS: five tiles with a switch, a menu, and a keyboard shortcut that works.",
  },
  "blueprint-section": {
    kind: "Animated feature section, React",
    text: "A feature section for React and Tailwind CSS: four cards with technical line drawings that move and play on hover.",
  },
  cairnlock: {
    kind: "Cybersecurity website template, Next.js",
    text: "A 27-page Next.js website for a security or AI company: product pages, customer stories, pricing, docs, and a blog.",
  },
  treadle: {
    kind: "AI agency website template for Next.js",
    text: "A 25-page Next.js website for a firm that builds AI agents: six case studies, eight notes, careers, about, and contact.",
  },
  switchgrass: {
    kind: "Energy SaaS website template, Next.js",
    text: "A 20-page Next.js website for energy and land software: platform, pricing, six site studies, notes, and a county map.",
  },
  counterfoil: {
    kind: "Sales SaaS website template, Next.js",
    text: "A 23-page Next.js website for quoting and sales software: three feature pages, pricing, four customer stories, and a blog.",
  },
  shiplap: {
    kind: "Construction SaaS website template",
    text: "A 19-page Next.js website for construction software: three workflow pages, pricing, a blog, and a waitlist.",
  },
  "pennyweight-dashboard": {
    kind: "Spend management dashboard template",
    text: "An 11-page Next.js and shadcn/ui dashboard for company spending: cards for people and AI agents, approvals, bills, and budgets.",
  },
  windowseat: {
    kind: "Healthcare SaaS website template",
    text: "A calm 22-page Next.js website for care home software: product, pricing, a journal, a changelog, and careers.",
  },
  shimstock: {
    kind: "Hardware SaaS website template, Next.js",
    text: "A 24-page Next.js website for hardware and engineering teams: product, six customer stories, pricing, a blog, and dark mode.",
  },
  pennyweight: {
    kind: "Fintech website template for Next.js",
    text: "A 33-page Next.js website for a spending product: features, solutions, eight customer stories, integrations, and pricing.",
  },
  makegood: {
    kind: "Healthcare AI website template, Next.js",
    text: "A 20-page Next.js website for a healthcare AI agent: three workflow pages, pricing, a blog, a waitlist, and working demos.",
  },
  plumbline: {
    kind: "Dark SaaS website template for Next.js",
    text: "A dark 20-page Next.js website for a developer or AI product: integrations, pricing, a journal, a changelog, and careers.",
  },
  holdfast: {
    kind: "Cybersecurity website template, Next.js",
    text: "A 23-page Next.js website for an AI security product: a product page, seven case studies, and eight articles.",
  },
  quayside: {
    kind: "Logistics AI website template, Next.js",
    text: "A 29-page Next.js website for freight and logistics AI agents: case studies, a blog, updates, careers, and pricing.",
  },
  crumbtrail: {
    kind: "SaaS website template with 3 home pages",
    text: "An 18-page Next.js website with a warm, a neubrutalist, and a minimal home page, plus pricing, a blog, and contact.",
  },
  heardline: {
    kind: "Healthcare dashboard template, shadcn/ui",
    text: "A Next.js dashboard for therapy practices: check-ins, follow-ups, therapists, and analytics, in dark and light.",
  },
  tansy: {
    kind: "Finance dashboard template, shadcn/ui",
    text: "An 11-page Next.js dashboard for personal finance: transactions, budgets, goals, accounts, and recurring bills.",
  },
  florin: {
    kind: "Invoice dashboard template, shadcn/ui",
    text: "A Next.js dashboard for invoicing: invoices, estimates, recurring invoices, payment links, payouts, and reports.",
  },
  shipkin: {
    kind: "AI agents website template for Next.js",
    text: "A 41-page Next.js website for an AI agents product and its studio: services, case studies, a gallery, a blog, and careers.",
  },
  "project-dashboard-kit": {
    kind: "Project management dashboard, shadcn/ui",
    text: "A Next.js project management dashboard: a kanban board, a timeline, team workload, reports, and deadline forecasts.",
  },
  "trading-dashboard-kit": {
    kind: "Trading dashboard template for Next.js",
    text: "A Next.js trading dashboard: candlesticks, an order book, a depth chart, a heatmap, a screener, and portfolio P&L.",
  },
  "people-dashboard-kit": {
    kind: "HR dashboard template for Next.js",
    text: "A Next.js HR dashboard for startup teams: attendance, time off, onboarding, timesheets, and people.",
  },
  ringwise: {
    kind: "Voice AI dashboard template, Next.js",
    text: "A Next.js dashboard for voice AI agents: live calls, call history with transcripts, campaigns, leads, and analytics.",
  },
  quire: {
    kind: "Documentation dashboard template",
    text: "A Next.js docs workspace for product teams: collections, review dates, tasks, a calendar, releases, and reporting.",
  },
  "ai-infra": {
    kind: "AI infrastructure landing page template",
    text: "A two-page Next.js launch site for an AI inference platform: product mockups, pricing, an FAQ, and a contact page.",
  },
  "data-checks": {
    kind: "Data SaaS landing page template",
    text: "A Next.js landing page for a data product: feature tabs, a comparison table, testimonials, pricing, and an FAQ.",
  },
  "team-workspace": {
    kind: "SaaS landing page template for Next.js",
    text: "A calm Next.js landing page for a team app: project mockups, integrations, customer stories, pricing, and an FAQ.",
  },
  "simplistic-saas": {
    kind: "AI SaaS landing page template",
    text: "A Next.js landing page for AI startups: a features bento, isometric illustrations, testimonials, pricing, and an FAQ.",
  },
  portfolio: {
    kind: "Free Next.js portfolio template",
    text: "A one-page portfolio for developers and designers: projects, services, testimonials, writing, and a contact form.",
  },
  sluicebase: {
    kind: "Database dashboard template for Next.js",
    text: "A full-screen Next.js dashboard for a Postgres platform: monitoring, branches, backups, and a working SQL editor.",
  },
  tilthbook: {
    kind: "Finance website template for Next.js",
    text: "A 27-page Next.js website for a finance product: solutions, customer stories, pricing, integrations, and a help center.",
  },
  dinproof: {
    kind: "Speech AI website template for Next.js",
    text: "A dark 24-page Next.js website for a speech recognition product: audio demos, models, docs, pricing, and a blog.",
  },
  moothall: {
    kind: "AI agent website template for Next.js",
    text: "A 22-page Next.js website for a company that sells AI agents: product demos, case studies, pricing, and a waitlist.",
  },
  fishtape: {
    kind: "LMS dashboard template for Next.js",
    text: "A full-screen Next.js learning app: courses, lessons, quizzes, a calendar, progress, and a study assistant.",
  },
  emberyard: {
    kind: "Developer tool website template",
    text: "A dark 21-page Next.js website for an AI developer tool: docs, compare, security, use cases, pricing, and a blog.",
  },
  rivetmoor: {
    kind: "AI studio website template for Next.js",
    text: "A light 24-page Next.js website for an AI studio or agency: services, products, five case studies, and 12 articles.",
  },
  yardmaple: {
    kind: "AI automation website template",
    text: "A dark Next.js website for a company that builds AI agents, with a 15-screen product dashboard visitors can click.",
  },
  saltlick: {
    kind: "Design studio website template, Next.js",
    text: "A 10-page Next.js website for a brand or website studio: a full-screen hero, five case studies, about, and contact.",
  },
  embosswell: {
    kind: "Creative studio website template",
    text: "A 17-page Next.js website for a creative or print studio: large type, a gallery, work, notes, and jobs.",
  },
  hawkstall: {
    kind: "AI marketing website template, Next.js",
    text: "A colorful 7-page Next.js website for an AI marketing product: features, agents, a price calculator, and contact.",
  },
  cribwork: {
    kind: "AI receptionist website template",
    text: "A Next.js website for a service that answers calls with AI for trade businesses: pricing, an FAQ, and a booking page.",
  },
  crewline: {
    kind: "AI agent landing page for Next.js",
    text: "A one-page Next.js launch site for an AI agent platform: a dashboard in the hero, use cases, integrations, and an FAQ.",
  },
  ballast: {
    kind: "Fintech landing page template, Next.js",
    text: "A one-page Next.js landing site for a finance platform: product mockups drawn in code, pricing, stories, and an FAQ.",
  },
};

/** "Spend management dashboard template", or the template's name without one. */
export function templateKind(template: SiteTemplate) {
  return TEMPLATE_SEARCH[template.slug]?.kind;
}

/** "AI agency website template for Next.js - Treadle" */
export function templateSearchTitle(template: SiteTemplate) {
  const kind = templateKind(template);
  return kind
    ? `${kind} - ${templateShortName(template)}`
    : `${template.name} template for Next.js`;
}

/** "Treadle: AI agency website template for Next.js", for the page's heading. */
export function templateHeading(template: SiteTemplate) {
  const kind = templateKind(template);
  return kind
    ? `${templateShortName(template)}: ${kind.charAt(0).toUpperCase()}${kind.slice(1)}`
    : `${template.name} template for Next.js`;
}

/** The dashboard kits' names already say "Dashboard Kit"; this drops it. */
const NAMED_KITS: Record<string, string> = {
  florin: "Florin",
  heardline: "Heardline",
  "people-dashboard-kit": "Muster",
  "pennyweight-dashboard": "Pennyweight",
  "project-dashboard-kit": "Kit",
  quire: "Quire",
  ringwise: "Ringwise",
  tansy: "Tansy",
  "trading-dashboard-kit": "Bourse",
};

function templateShortName(template: SiteTemplate) {
  return NAMED_KITS[template.slug] ?? template.name;
}

function priceLine(template: SiteTemplate) {
  if (isFreeTemplate(template)) {
    return "Free under the MIT license.";
  }
  const price = templatePriceLabel(template);
  if (isProTemplate(template)) {
    return isSoldAlone(template)
      ? `${price} once, or with Pro.`
      : "Included with Cortexcn Pro.";
  }
  return `${price}, paid once.`;
}

/** What the template holds and what it costs, for its search result. */
export function templateSearchDescription(template: SiteTemplate) {
  const text = TEMPLATE_SEARCH[template.slug]?.text ?? `${template.summary}.`;
  return `${text} ${priceLine(template)}`;
}

/**
 * Three templates to look at next: the same kind of thing (a dashboard or a
 * website), with the most categories in common. The list starts from the
 * template's own place, so the links spread over all of them.
 */
export function relatedTemplates(template: SiteTemplate, count = 3) {
  const place = SITE_TEMPLATES.indexOf(template);
  const others = [
    ...SITE_TEMPLATES.slice(place + 1),
    ...SITE_TEMPLATES.slice(0, Math.max(place, 0)),
  ].filter(
    (other) =>
      !isPageSection(other) &&
      isDashboardKit(other) === isDashboardKit(template),
  );
  const shared = (other: SiteTemplate) =>
    other.categories.filter((category) =>
      template.categories.includes(category),
    ).length;
  return others.sort((a, b) => shared(b) - shared(a)).slice(0, count);
}
