import type {
  SiteTemplate,
  TemplateCategory,
  ThemedImage,
} from "@/lib/site-templates";
import { saleCode } from "@/lib/template-sale";

/*
 * Templates whose Buy button opens their own Dodo Payments checkout. Dodo
 * takes the payment and hands over the zip, so there is no zip in this repo,
 * and they are not part of Pro, the 3-pack, or a purchases page here.
 *
 * Their pictures are plain files in public/img/templates/<slug>, not imports:
 * the server bundle is close to its size limit, and imports add to it.
 */

/** The day the first ones came out. A later template has its own date. */
const RELEASED = "2026-12-30";
const STACK = [
  "Next.js 16",
  "React 19",
  "Tailwind CSS 4",
  "Motion",
  "TypeScript",
];

/** A picture in light and dark, for a template with one fixed look. */
function shot(slug: string, file: string, height = 900): ThemedImage {
  const image = {
    src: `/img/templates/${slug}/${file}.webp`,
    width: 1440,
    height,
  };
  return { light: image, dark: image };
}

interface DirectTemplate {
  slug: string;
  name: string;
  /** The Dodo product, sold at `price`. */
  product: string;
  price: number;
  /** YYYY-MM-DD, when it came out after the first ones. */
  released?: string;
  /** A website unless it says otherwise. */
  kind?: SiteTemplate["kind"];
  pages?: number;
  /** What it is built with, when that is not STACK. */
  stack?: string[];
  summary: string;
  categories: TemplateCategory[];
  sections: string[];
  features: string[];
  customize: string;
  /** The height of desktop.webp at 1440 wide; dashboards show the card. */
  height?: number;
  /** Page name and picture file. */
  shots?: [string, string][];
}

const DIRECT: DirectTemplate[] = [
  {
    slug: "rudmark",
    name: "Rudmark",
    product: "pdt_0NvMu28Sdc4xboZbJSnXK",
    price: 299,
    released: "2027-01-02",
    pages: 31,
    summary:
      "A 31-page website for an AI, data, or developer tools company, in red, black, and white, with sculptures drawn as moving dots, line diagrams that run, and product demos that visitors can use",
    categories: ["saas", "ai"],
    sections: [
      "Home",
      "Platform",
      "Experts",
      "Tasks",
      "Worlds",
      "Graders",
      "Evals",
      "Runs",
      "Fields",
      "Customers",
      "Research",
      "Pricing",
      "Docs",
      "Security",
      "Careers",
      "About",
      "Contact",
      "Sign up",
      "Privacy",
      "Terms",
    ],
    features: [
      "6 product pages, 4 industry pages, 3 customer stories, and 4 research articles.",
      "Pictures drawn live as red and black dots that react to the pointer.",
      "Demos that work: find the mistake, a practice ledger, a run replay, an entry test, and a price calculator.",
      "Search set-up on every page: titles, structured data, share pictures, a sitemap, and llms.txt.",
      "The forms check their fields and send nothing until you connect a service.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the words in content/, and the colors at the top of app/globals.css. One switch in config/site.ts lets search engines in when you launch.",
    height: 9041,
    shots: [
      ["Platform", "platform"],
      ["Worlds", "worlds"],
      ["Medicine", "medicine"],
      ["Customers", "customers"],
      ["Pricing", "pricing"],
      ["Research", "research"],
      ["About", "about"],
    ],
  },
  {
    slug: "follow-section",
    name: "Follow",
    product: "pdt_0NvN61Ct9FmZnuif1vkIG",
    price: 88,
    released: "2027-01-02",
    kind: "section",
    summary:
      "A product tour section: the list on the left stays in view and marks the step you are reading, while three product windows scroll by on the right",
    categories: ["sections", "saas"],
    sections: ["Check-in window", "Cold storage window", "Results window"],
    features: [
      "The list follows the scroll, and a click jumps to the step.",
      "Three product windows with buttons that change their rows.",
      "A moving green backdrop, drawn in code.",
      "Every word and number is in one file.",
    ],
    customize:
      "Every word and number is in sections/follow/content.ts, and the colors are variables at the top of its CSS file.",
    height: 2104,
    shots: [
      ["List", "close-1"],
      ["Check-in", "close-2"],
      ["Cold storage", "close-3"],
      ["Results", "close-4"],
    ],
  },
  {
    slug: "keyring-section",
    name: "Keyring",
    stack: STACK.filter((name) => name !== "Motion"),
    product: "pdt_0NvN619nzxwpNFwT20qfh",
    price: 88,
    released: "2027-01-02",
    kind: "section",
    summary:
      "A dark feature section with four cards under a green light, each with a line drawing that reacts to the pointer",
    categories: ["sections", "saas", "ai"],
    sections: ["Lock card", "Network card", "Sharing card", "Record card"],
    features: [
      "Four line drawings that light up under the pointer, with touch, and with the keyboard.",
      "A slow green light behind the cards, drawn in code.",
      "Only React and Tailwind CSS, no animation package.",
      "Every word is in one file.",
    ],
    customize:
      "Every word is in sections/keyring/content.ts, and the colors are variables at the top of its CSS file.",
    height: 1213,
    shots: [
      ["Lock", "close-1"],
      ["Network", "close-2"],
      ["Sharing", "close-3"],
      ["Record", "close-4"],
    ],
  },
  {
    slug: "bento-section",
    name: "Bento",
    product: "pdt_0NvN616RVMwAtBEp0AK48",
    price: 88,
    released: "2027-01-02",
    kind: "section",
    summary:
      "A bento grid section with five tiles and controls that work: a switch, a menu, a week and month switch, and a keyboard shortcut",
    categories: ["sections", "saas"],
    sections: [
      "Chat tile",
      "Calendars tile",
      "Percentage tile",
      "Hours tile",
      "Shortcut tile",
    ],
    features: [
      "Controls that work with the pointer, touch, and the keyboard.",
      "Numbers that count to their new value.",
      "The keyboard shortcut on the last tile works on the page.",
      "Every word and number is in one file.",
    ],
    customize:
      "Every word and number is in sections/bento/content.ts, and the colors are variables at the top of its CSS file.",
    height: 1051,
    shots: [
      ["Chat", "close-1"],
      ["Percentage", "close-2"],
      ["Hours", "close-3"],
      ["Shortcut", "close-4"],
    ],
  },
  {
    slug: "blueprint-section",
    name: "Blueprint",
    product: "pdt_0NvN613TvsTnDLAoRd9yN",
    price: 88,
    released: "2027-01-02",
    kind: "section",
    summary:
      "A feature section with four cards in a stepped grid, each with a technical line drawing that moves and plays again on hover",
    categories: ["sections", "saas"],
    sections: ["Recipe card", "Check card", "Start card", "Lanes card"],
    features: [
      "Four line drawings that move when they come into view and play again on hover.",
      "Drawings made in code, so they stay sharp at every size.",
      "A heading and a short text beside the cards.",
      "Every word is in one file.",
    ],
    customize:
      "Every word is in sections/blueprint/content.ts, and the colors are variables at the top of its CSS file.",
    height: 1772,
    shots: [
      ["Recipe", "close-1"],
      ["Check", "close-2"],
      ["Start", "close-3"],
      ["Lanes", "close-4"],
    ],
  },
  {
    slug: "cairnlock",
    name: "Cairnlock",
    product: "pdt_0NvLdMeMpJLvWIYKdsLea",
    price: 299,
    released: "2027-01-01",
    pages: 27,
    summary:
      "A 27-page website for a cybersecurity or AI product, with moving mountains made of dots, drawings in the same style, and product demos that react to clicks",
    categories: ["saas", "ai"],
    sections: [
      "Home",
      "Platform",
      "Pass",
      "Device Check",
      "Lookout",
      "Data Rooms",
      "Customers",
      "Security",
      "Pricing",
      "Docs",
      "Blog",
      "Changelog",
      "About",
      "Contact",
      "Sign up",
      "Sign in",
      "Privacy",
      "Terms",
    ],
    features: [
      "4 module pages, 4 customer stories, 5 articles, and a docs page with search.",
      "Halftone mountains that follow the pointer, and 11 drawings made of dots.",
      "Demos that work: access decisions, a device list, a session replay, and a price calculator.",
      "Search set-up on every page: titles, structured data, share pictures, a sitemap, and llms.txt.",
      "The forms check their fields and send nothing until you connect a service.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the words in content/, and the colors at the top of app/globals.css. One switch in config/site.ts lets search engines in when you launch.",
    height: 8955,
    shots: [
      ["Platform", "platform"],
      ["Lookout", "lookout"],
      ["Customers", "customers"],
      ["Pricing", "pricing"],
      ["Docs", "docs"],
      ["Blog", "blog"],
      ["About", "about"],
    ],
  },
  {
    slug: "sluicebase",
    name: "Sluicebase",
    product: "pdt_0NvC8gD4i8s73Y99QTKgy",
    price: 299,
    kind: "dashboard",
    pages: 13,
    summary:
      "A full-screen dashboard for a Postgres platform, with monitoring, branches, backups, and a SQL editor that runs on sample tables",
    categories: ["dashboards", "saas"],
    sections: [
      "Monitoring",
      "Project",
      "Environments",
      "Integrations",
      "Settings",
      "Branch",
      "SQL editor",
      "Configuration",
      "Backups",
      "Data masking",
      "API access",
      "Authentication",
      "Plans",
    ],
    features: [
      "13 pages on sample data, with no backend. What you change stays in the browser tab.",
      "A SQL editor that runs SELECT queries on the sample tables.",
      "Light and dark mode, search, alerts, and undo.",
      "A phone layout with its own tab bar.",
      "Charts drawn in code, with tests for the numbers, the SQL engine, and the masking.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the projects, tables, and plans in content/, the numbers in lib/metrics.ts, and the colors at the top of app/globals.css.",
    shots: [
      ["Project", "project"],
      ["SQL editor", "sql"],
      ["Branch", "branch"],
      ["Backups", "backups"],
      ["Settings", "settings"],
    ],
  },
  {
    slug: "tilthbook",
    name: "Tilthbook",
    product: "pdt_0NvC8fajH6avyPfwWiS0m",
    price: 299,
    pages: 27,
    summary:
      "A 27-page website for a finance product, shown as a farm finance company, with a product demo on the home page that visitors can click through",
    categories: ["saas"],
    sections: [
      "Home",
      "Platform",
      "Solutions",
      "Customer stories",
      "Pricing",
      "Integrations",
      "Blog",
      "Changelog",
      "Help center",
      "About",
      "Contact",
      "Legal",
    ],
    features: [
      "4 solution pages, 4 customer stories, and 6 blog articles, each set with its own index.",
      "A product demo that reads from one file of sample farm data.",
      "Forms are front end only, ready to connect.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the text in content/, the demo farm in content/farm.ts, and the colors at the top of app/globals.css.",
    height: 13_655,
    shots: [
      ["Platform", "platform"],
      ["Pricing", "pricing"],
      ["Solutions", "solutions"],
      ["Customers", "customers"],
      ["Blog", "blog"],
    ],
  },
  {
    slug: "dinproof",
    name: "Dinproof",
    product: "pdt_0NvC8fzMo4cc14tZTlOsg",
    price: 299,
    pages: 24,
    summary:
      "A 24-page dark green website for a speech recognition product, with audio demos that make their own sound in the browser",
    categories: ["ai", "saas"],
    sections: [
      "Home",
      "Models",
      "Agents",
      "Solutions",
      "Pricing",
      "Customers",
      "Docs",
      "Blog",
      "About",
      "Contact",
      "Sign in and start",
      "Legal",
    ],
    features: [
      "6 solution pages and 4 blog articles, each set with its own index.",
      "Audio demos with no recordings and no servers to set up.",
      "A globe and a price calculator.",
      "Sign in, get started, and contact forms are front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the text in content/, the figures in content/benchmarks.ts, and the colors at the top of app/globals.css.",
    height: 10_223,
    shots: [
      ["Models", "models"],
      ["Agents", "agents"],
      ["Pricing", "pricing"],
      ["Customers", "customers"],
      ["Docs", "docs"],
    ],
  },
  {
    slug: "moothall",
    name: "Moothall",
    product: "pdt_0NvC8flZeNDHr9CWOhaZh",
    price: 299,
    pages: 22,
    summary:
      "A 22-page website for a company that sells AI agents, shown as one that serves town and city halls, with product demos built in code",
    categories: ["ai", "saas"],
    sections: [
      "Home",
      "Product",
      "Case studies",
      "Pricing",
      "Blog",
      "Changelog",
      "Waitlist",
      "About",
      "Contact",
      "Legal",
    ],
    features: [
      "4 case studies and 6 blog articles, each set with its own index.",
      "Product demos built in code, with sample data.",
      "Art drawn in code, plus public domain paintings and photos.",
      "Contact and waitlist forms are front end only.",
    ],
    customize:
      "Change the menus in config/site.ts, everything else you read in content/, the pictures in public/images, and the colors at the top of app/globals.css.",
    height: 12_463,
    shots: [
      ["Product", "product"],
      ["Pricing", "pricing"],
      ["Case studies", "case-study"],
      ["Blog", "blog"],
      ["About", "about"],
    ],
  },
  {
    slug: "fishtape",
    name: "Fishtape",
    product: "pdt_0NvC8fU7olSn6ph8hOdkf",
    price: 299,
    kind: "dashboard",
    pages: 19,
    summary:
      "A full-screen learning app, shown as a course platform for electrical apprentices, with courses, quizzes, a calendar, and a study assistant",
    categories: ["dashboards"],
    sections: [
      "Dashboard",
      "Assistant",
      "Progress",
      "Assessments",
      "Courses",
      "Lessons",
      "Modules",
      "Calendar",
      "Files",
      "Community",
      "Five study tools",
      "Settings",
      "Upgrade",
    ],
    features: [
      "19 screens with 6 courses, 48 lessons, and 6 quizzes to show how it fills up.",
      "Study tools: a conduit bender, flash cards, an hours log, notes, and Ohm's law.",
      "The assistant picks from prepared answers. No language model is called.",
      "Light and dark mode, with progress saved in the browser and no backend.",
    ],
    customize:
      "Change the name in config/site.ts, the menu in config/nav.ts, the courses and quizzes in content/, and the colors at the top of app/globals.css.",
    shots: [
      ["Courses", "courses"],
      ["Calendar", "calendar"],
      ["Assessments", "assessments"],
      ["Progress", "progress"],
      ["Community", "community"],
    ],
  },
  {
    slug: "emberyard",
    name: "Emberyard",
    product: "pdt_0NvC8fvymdEVwAAhl88pA",
    price: 299,
    pages: 21,
    summary:
      "A 21-page dark orange website for an AI product used by software teams, with animated product windows and a light theme as well",
    categories: ["ai", "saas"],
    sections: [
      "Home",
      "Demo",
      "Docs",
      "Compare",
      "Engineering",
      "Security",
      "Use cases",
      "Pricing",
      "Blog",
      "Careers",
      "Sign in and start",
      "Legal",
    ],
    features: [
      "3 use case pages and 5 blog articles with a blog index.",
      "Product windows that play by themselves, with the text in one file.",
      "Dark and light theme.",
      "Sign in, get started, and demo request forms are front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the text in content/, what the windows show in content/demo.ts, and the colors at the top of app/globals.css.",
    height: 7836,
    shots: [
      ["Demo", "demo"],
      ["Engineering", "engineering"],
      ["Security", "security"],
      ["Blog", "blog"],
      ["Pricing", "pricing"],
    ],
  },
  {
    slug: "rivetmoor",
    name: "Rivetmoor",
    product: "pdt_0NvC8fi4pBN9P66rYpKy0",
    price: 299,
    pages: 24,
    summary:
      "A 24-page light website for an AI studio or agency that sells services and shows its own tools, with small product screens that work",
    categories: ["agency", "ai"],
    sections: [
      "Home",
      "Services",
      "Products",
      "Case studies",
      "Articles",
      "About",
      "Contact",
    ],
    features: [
      "5 case studies and 12 articles, each set with its own index.",
      "Six sample tools, a chat demo, and product screens to click.",
      "Moving blue light drawn in code.",
      "A contact form that checks its fields, front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the offers, case studies, and articles in content/, and the colors at the top of app/globals.css.",
    height: 8689,
    shots: [
      ["Services", "services"],
      ["Products", "products"],
      ["Case studies", "case-studies"],
      ["Articles", "resources"],
      ["About", "about"],
    ],
  },
  {
    slug: "yardmaple",
    name: "Yardmaple",
    product: "pdt_0NvC8fXIxjdjoFHXHrsxF",
    price: 299,
    pages: 6,
    summary:
      "A dark website for a company that builds AI agents for operations teams, with a 15-screen dashboard that visitors can click through",
    categories: ["ai", "saas"],
    sections: [
      "Home",
      "Dashboard",
      "Agents",
      "How we work",
      "About",
      "Contact",
    ],
    features: [
      "A dashboard with 15 screens in 4 groups, on sample data.",
      "Agent demos to try and a before and after slider.",
      "A contact form that checks its fields, front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the text in content/, the dashboard in content/platform.ts, and the colors at the top of app/globals.css.",
    height: 15_733,
    shots: [
      ["Dashboard", "platform"],
      ["Agents", "agents"],
      ["How we work", "how-we-work"],
      ["About", "about"],
      ["Contact", "contact"],
    ],
  },
  {
    slug: "saltlick",
    name: "Saltlick",
    product: "pdt_0NvC8feH5Yoy5XbtqAfSJ",
    price: 299,
    pages: 10,
    summary:
      "A 10-page website for a small brand and website studio, with a full-screen hero, a picture trail that follows the pointer, and five case studies",
    categories: ["agency", "portfolio"],
    sections: [
      "Home",
      "Work",
      "Five case studies",
      "About",
      "Contact",
      "Privacy",
    ],
    features: [
      "Logos, posters, signs, and screens for each project, drawn in code.",
      "Smooth scrolling and a picture trail on the home page.",
      "A contact form that checks its fields, ready for your own service.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the projects in content/projects.ts, the pictures in public/images, and the colors at the top of app/globals.css.",
    height: 4425,
    shots: [
      ["Work", "work"],
      ["About", "about"],
      ["Contact", "contact"],
    ],
  },
  {
    slug: "embosswell",
    name: "Embosswell",
    product: "pdt_0NvC8fsX0FPDe5kWXkSjU",
    price: 299,
    pages: 17,
    summary:
      "A 17-page website with large type for a creative or print studio, shown as one that makes braille and raised print, with a live braille tool",
    categories: ["agency", "portfolio"],
    sections: [
      "Home",
      "Formats",
      "Work",
      "Gallery",
      "Reprints",
      "Proof days",
      "Notes",
      "About",
      "Jobs",
      "Contact",
      "Terms",
    ],
    features: [
      "4 format pages, a gallery, and a notes index with 3 articles.",
      "A tool that turns a word into braille, and shapes made of dots.",
      "Pictures made for this template, no stock photos.",
      "The contact form is front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the words in content/, the pictures in public/images, and the colors at the top of app/globals.css.",
    height: 17_001,
    shots: [
      ["Work", "work"],
      ["Gallery", "gallery"],
      ["Formats", "formats"],
      ["About", "about"],
      ["Contact", "contact"],
    ],
  },
  {
    slug: "hawkstall",
    name: "Hawkstall",
    product: "pdt_0NvC8fpF2jJye5E08uAQz",
    price: 299,
    pages: 7,
    summary:
      "A colorful 7-page website for an AI marketing product aimed at small shops, with block objects drawn on canvas in place of photos",
    categories: ["ai", "small-business"],
    sections: [
      "Home",
      "Features",
      "Agents",
      "Service",
      "Pricing",
      "About",
      "Contact",
    ],
    features: [
      "A small 3D block renderer on canvas.",
      "Product demos and a price calculator that work.",
      "A page for a done-for-you service.",
      "A contact form that checks its fields, front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the text and prices in content/, and the colors at the top of app/globals.css.",
    height: 13_897,
    shots: [
      ["Features", "features"],
      ["Agents", "agents"],
      ["Service", "shop-hand"],
      ["Pricing", "pricing"],
      ["About", "about"],
    ],
  },
  {
    slug: "cribwork",
    name: "Cribwork",
    product: "pdt_0NvC8g3CmzWiYV694Bjoy",
    price: 200,
    pages: 4,
    summary:
      "A landing page for a service that uses AI to answer calls, type up quotes, and chase invoices for trade businesses, with a booking page",
    categories: ["ai", "small-business"],
    sections: ["Home", "Book a call", "Privacy", "Terms"],
    features: [
      "A home page with services, process, industries, cases, pricing, and FAQ.",
      "Line drawings built in code and a moving light hero.",
      "A booking form with a time picker, front end only.",
    ],
    customize:
      "Change the name and menus in config/site.ts, the words in content/, the pictures in public/images, and the colors at the top of app/globals.css.",
    height: 9730,
  },
  {
    slug: "crewline",
    name: "Crewline",
    product: "pdt_0NvC8g6a3Yr0djgiPR7bZ",
    price: 200,
    summary:
      "A one-page launch site for an AI agent platform, with a product dashboard in the hero and every word in one config file",
    categories: ["ai", "saas"],
    sections: [
      "Hero with dashboard",
      "Agents",
      "Approvals",
      "Use cases",
      "Integrations",
      "Templates",
      "Security",
      "Stories",
      "FAQ",
    ],
    features: [
      "Use case tabs that switch on their own.",
      "The words, links, and numbers sit in one file, in the order of the page.",
    ],
    customize:
      "Change every word, link, and number in config/site.ts, and the colors at the top of app/globals.css.",
    height: 13_499,
  },
  {
    slug: "ballast",
    name: "Ballast",
    product: "pdt_0NvC8g9y4mCKNl7t0nICq",
    price: 200,
    summary:
      "A one-page landing site for a finance platform, with product mockups drawn in code so there are no screenshots to replace",
    categories: ["saas"],
    sections: [
      "Hero",
      "Features",
      "Spend overview",
      "Pricing",
      "Quotes",
      "Stories",
      "News",
      "FAQ",
    ],
    features: [
      "Pricing with a monthly and yearly switch.",
      "Menu links to other pages lead to sections until you add those pages.",
      "A sign-up field in the footer, front end only.",
    ],
    customize:
      "Change the name, menus, prices, and questions in config/site.ts, the stories in content/, and the colors at the top of app/globals.css.",
    height: 10_419,
  },
];

/**
 * The Dodo checkout for one product. During the sale the link carries its
 * code, and once the code has ended Dodo opens the checkout without it.
 */
function checkoutUrl({ slug, product }: DirectTemplate) {
  const url = `https://checkout.dodopayments.com/buy/${product}?quantity=1`;
  const code = saleCode([slug]);
  return code ? `${url}&discountCode=${code}&showDiscounts=false` : url;
}

/** A section has its page on the shared preview site, a website its own. */
function previewUrl({ slug, kind }: DirectTemplate) {
  return kind === "section"
    ? `https://feature-sections.syedmoinuddin.com/${slug.replace("-section", "")}/`
    : `https://${slug}.syedmoinuddin.com`;
}

export const DIRECT_TEMPLATES: SiteTemplate[] = DIRECT.map((template) => {
  const { slug } = template;
  const card = shot(slug, "card");
  return {
    slug,
    name: template.name,
    kind: template.kind ?? "landing",
    summary: template.summary,
    price: template.price,
    checkoutUrl: checkoutUrl(template),
    pages: template.pages,
    categories: template.categories,
    released: template.released ?? RELEASED,
    updated: template.released ?? RELEASED,
    stack: template.stack ?? STACK,
    sections: template.sections,
    features: template.features,
    customize: template.customize,
    screenshots: {
      card,
      desktop: template.height ? shot(slug, "desktop", template.height) : card,
    },
    pageShots: template.shots?.map(([name, file]) => ({
      name,
      image: shot(slug, file),
    })),
    previewUrl: previewUrl(template),
  };
});
