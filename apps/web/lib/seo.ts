import type { Metadata } from "next";

import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/contact-details";
import { OG_IMAGE_SIZE, ogImageUrl, ogSectionFor } from "@/lib/og";
import { madeShareImageUrl } from "@/lib/share-images";
import {
  canonicalUrlFor,
  DOCS_URL,
  LIBRARY_HOME_ROUTE,
  SITE_URL,
  STUDIO_URL,
} from "@/lib/site-url";

/*
 * Search and sharing metadata shared by every page. Titles use a hyphen, not a
 * dash, and every page gets an absolute canonical URL on the domain that owns
 * it (docs on ui.cortexcn.dev, everything else on www.cortexcn.dev), plus a
 * share image drawn from its title and description (lib/og.ts).
 */

export const SITE_NAME = "Cortexcn";

export const SITE_TITLE = "Cortexcn - shadcn/ui components, charts, and blocks";

export const SITE_DESCRIPTION =
  "Cortexcn is a shadcn/ui registry of React components, charts, and blocks. Install them with one command, or let your AI agent build with them. Built for freelancers, developers, and startups who ship fast.";

/** The Studio home page, which sells client work. */
export const HOME_TITLE =
  "Next.js developer for websites and web apps - Cortexcn Studio";

export const HOME_DESCRIPTION =
  "Hire a Next.js developer for landing pages, websites, online stores, web apps, and AI features. A written quote first, a preview every week, and code you own.";

export const SITE_KEYWORDS = [
  "Cortexcn",
  "shadcn/ui",
  "shadcn registry",
  "React components",
  "React charts",
  "Tailwind CSS components",
  "Next.js components",
  "UI blocks",
  "landing page components",
  "dashboard components",
  "AI agent",
  "MCP",
];

export const AUTHOR = {
  name: "Syed Moinuddin",
  url: "https://syedmoinuddin.com",
};

/** The X account credited on large cards. */
export const X_HANDLE = "@moinbuilds";

/** Square brand mark (356 x 356), crawlable, for structured data. */
export const LOGO_URL = `${SITE_URL}/img/cortexcn/icon-light.png`;

/** What a page's share image shows, where it should differ from the page. */
export interface ShareImageOptions {
  /** The card's title, when the page title has words the card doesn't need. */
  title?: string;
  /** The label at the top of the card; by default, the page's section. */
  section?: string;
  /** The registry item the page installs, shown as its install command. */
  item?: string;
  /** A fixed image, such as "/opengraph-image.png", instead of a drawn card. */
  src?: string;
  /** Alt text for the image; by default, the page's share title. */
  alt?: string;
}

interface PageMetadataInput {
  /** Page title; the root template adds " | Cortexcn". */
  title: string;
  description: string;
  /** Pathname, e.g. "/blocks"; resolved to the owning domain. */
  path: string;
  /** Use the title as is, without the site suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: ShareImageOptions;
  /** True when the page has a markdown copy at its address plus `.md`. */
  markdown?: boolean;
}

/** Absolute URL of a page's share image, as pageMetadata() links it. */
export function shareImageUrl({
  title,
  description,
  path,
  image = {},
}: Pick<PageMetadataInput, "title" | "description" | "path" | "image">) {
  if (image.src) {
    return new URL(image.src, canonicalUrlFor(path)).href;
  }
  const made = madeShareImageUrl(path);
  if (made) {
    return made;
  }
  return ogImageUrl({
    title: image.title ?? title,
    description,
    section: image.section ?? ogSectionFor(path),
    path,
    item: image.item,
  });
}

/** Canonical, Open Graph, and Twitter metadata for one page, with its share image. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  image = {},
  markdown = false,
}: PageMetadataInput): Metadata {
  const url = canonicalUrlFor(path);
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const shareImage = {
    url: shareImageUrl({ title, description, path, image }),
    alt: image.alt ?? shareTitle,
  };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      // A plain copy of the page, for AI agents.
      ...(markdown ? { types: { "text/markdown": `${url}.md` } } : {}),
    },
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [
        {
          ...shareImage,
          ...OG_IMAGE_SIZE,
          type: shareImage.url.includes(".jpg") ? "image/jpeg" : "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      creator: X_HANDLE,
      images: [shareImage],
    },
  };
}

/* ------------------------------------------------------------------------ */
/* Structured data (schema.org JSON-LD)                                      */
/* ------------------------------------------------------------------------ */

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${AUTHOR.url}/#person`;

/** The www home page: the site, the organization behind it, and its founder. */
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        alternateName: ["Cortexcn UI", "cortexcn.dev"],
        url: `${SITE_URL}/`,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
          width: 356,
          height: 356,
        },
        description: SITE_DESCRIPTION,
        founder: { "@id": FOUNDER_ID },
        sameAs: [DOCS_URL],
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: AUTHOR.name,
        url: AUTHOR.url,
      },
    ],
  };
}

/** The Studio home page, which has a site name of its own in search results. */
export function studioJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${STUDIO_URL}/#website`,
    name: `${SITE_NAME} Studio`,
    url: `${STUDIO_URL}/`,
    description: HOME_DESCRIPTION,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

/** A template with a price, which can then show under its search result. */
export function productJsonLd({
  name,
  description,
  path,
  image,
  price,
  priceValidUntil,
}: {
  name: string;
  description: string;
  path: string;
  /** Absolute URLs of its pictures. */
  image: string[];
  /** In US dollars, paid once. */
  price: number;
  /** The last day of a sale price, YYYY-MM-DD. */
  priceValidUntil?: string;
}) {
  const url = canonicalUrlFor(path);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image,
    url,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "USD",
      ...(priceValidUntil ? { priceValidUntil } : {}),
      availability: "https://schema.org/InStock",
      url,
    },
  };
}

/** Contact page: how to reach the organization behind the site. */
export function contactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${STUDIO_URL}/contact#webpage`,
    url: `${STUDIO_URL}/contact`,
    name: `Contact ${SITE_NAME}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE.e164,
        availableLanguage: ["English"],
      },
    },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** The first crumb of every product and library page. */
export const HOME_CRUMB: Crumb = { name: "Home", path: LIBRARY_HOME_ROUTE };

/** The first crumb of every Studio page. */
export const STUDIO_CRUMB: Crumb = { name: "Cortexcn Studio", path: "/" };

/** BreadcrumbList for a page, from the home page down. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: canonicalUrlFor(crumb.path),
    })),
  };
}

/** Kinds of page schema.org has a name for. */
type PageType = "WebPage" | "AboutPage" | "CollectionPage" | "ProfilePage";

/**
 * A page and its breadcrumb trail, for the pages that are not a product or an
 * article. `items` are the pages a collection lists, in order.
 */
export function pageJsonLd({
  type = "WebPage",
  name,
  description,
  crumbs,
  items,
  about,
}: {
  type?: PageType;
  name: string;
  description: string;
  /** From the home page down to this one. */
  crumbs: Crumb[];
  items?: Crumb[];
  /** What the page is about, such as a person or a service. */
  about?: object;
}) {
  const url = canonicalUrlFor(crumbs.at(-1)?.path ?? "/");
  const { "@context": _, ...breadcrumb } = breadcrumbJsonLd(crumbs);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(about
          ? { [type === "WebPage" ? "about" : "mainEntity"]: about }
          : {}),
        ...(items
          ? {
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: items.length,
                itemListElement: items.map((item, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: item.name,
                  url: canonicalUrlFor(item.path),
                })),
              },
            }
          : {}),
      },
      { ...breadcrumb, "@id": `${url}#breadcrumb` },
    ],
  };
}

/** Syed Moinuddin, who builds everything here. */
export const PERSON_JSON_LD = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: AUTHOR.name,
  url: AUTHOR.url,
  jobTitle: "Senior Full Stack AI Engineer",
  sameAs: [
    "https://github.com/SyedMoin-Lab",
    `https://x.com/${X_HANDLE.slice(1)}`,
  ],
};

/** A documentation page, published by Cortexcn. */
export function docsArticleJsonLd({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description?: string;
  path: string;
  /** The page's share image, from shareImageUrl(). */
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description,
    url: canonicalUrlFor(path),
    image,
    inLanguage: "en",
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    isPartOf: { "@type": "WebSite", name: `${SITE_NAME} Docs`, url: DOCS_URL },
  };
}
