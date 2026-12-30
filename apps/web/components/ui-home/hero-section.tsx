import Link from "next/link";
import { CHANGELOG } from "@/lib/changelog";
import { getSiteTemplate, isDashboardKit } from "@/lib/site-templates";
import { cn } from "@/lib/utils";

import { ChevronRightIcon, PrimaryLink, SecondaryLink } from "./primitives";
import { HeadingWords } from "./reveal";
import { StackTicker } from "./stack-ticker";

/** A release with more templates than this gives their count, not the names. */
const MOST_NAMED = 3;

const TEMPLATE_HREF_RE = /^\/templates\/([\w-]+)$/;

/**
 * The newest templates, from the latest changelog entry that ships any, so
 * this line keeps up on its own.
 */
function newestTemplates() {
  for (const release of CHANGELOG) {
    const templates = release.items.flatMap(({ href }) => {
      const slug = TEMPLATE_HREF_RE.exec(href)?.[1];
      return (slug && getSiteTemplate(slug)) || [];
    });
    const [first] = templates;
    if (first) {
      if (templates.length > MOST_NAMED) {
        return {
          text: `${templates.length} new templates, with ${first.name} and ${templates[1]?.name}`,
          href: "/templates",
        };
      }
      const noun = templates.every(isDashboardKit) ? "dashboard" : "website";
      return templates.length === 1
        ? {
            text: `${first.name}, a new ${noun}`,
            href: `/templates/${first.slug}`,
          }
        : {
            text: `${templates.length} new ${noun}s: ${new Intl.ListFormat("en-US").format(templates.map((template) => template.name))}`,
            href: "/templates",
          };
    }
  }
  return { text: "See the website templates", href: "/templates" };
}

const ANNOUNCEMENT = { tag: "New", ...newestTemplates() };

const HEADLINE = [
  { text: "Landing pages and dashboards," },
  { text: "one prompt away.", muted: true },
];

/** CSS-only entrance, so the copy animates in before hydration finishes. */
const enterClassName =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

export function HeroSection() {
  return (
    <section className="pb-16 md:pb-20" id="hero">
      {/*
        One centered block: the copy, then the row of tools it is built with,
        in the middle of the screen, across and down, from phones up.
      */}
      <div className="relative z-10 flex flex-col items-center px-4 pt-28 sm:px-6 md:pt-36 lg:min-h-[min(880px,100svh)] lg:justify-center lg:pt-24">
        <div className="flex w-full min-w-0 max-w-3xl flex-col items-center text-center">
          <Link
            className={cn(
              "group mb-7 inline-flex max-w-full items-center gap-2.5 text-body text-sm sm:text-base",
              enterClassName,
            )}
            href={ANNOUNCEMENT.href}
          >
            <span className="rounded-[4px] bg-muted px-1.5 py-1 font-medium text-xs uppercase leading-none">
              {ANNOUNCEMENT.tag}
            </span>
            <span className="underline-offset-4 group-hover:underline">
              {ANNOUNCEMENT.text}
            </span>
            <ChevronRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          {/*
              Two rows, each kept whole from sm up. The wider, "Landing pages
              and dashboards,", is about 14 times the font size wide, so the
              size follows the screen width and stops at 3.25rem. On phones
              the first row may wrap, so the type stays readable.
            */}
          <h1 className="font-light font-sentient text-[min(3.25rem,calc((100vw-3rem)/7.9))] leading-[1.08] tracking-[-0.05em] sm:whitespace-nowrap sm:text-[min(3.25rem,calc((100vw-3rem)/14.5))]">
            <HeadingWords
              breakLines
              enterOnLoad
              lines={HEADLINE}
              mutedClassName="text-body"
            />
          </h1>

          <p
            className={cn(
              "mt-6 max-w-lg text-pretty text-body text-lg leading-[1.4] delay-300",
              enterClassName,
            )}
          >
            Components, blocks, charts, AI interfaces, dashboard kits, and
            website templates for shadcn/ui. Ask Claude, Cursor, or VS Code for
            one, and the source lands in your repo, ready to ship.
          </p>

          <div
            className={cn(
              "mt-9 flex flex-wrap items-center justify-center gap-3 delay-500",
              enterClassName,
            )}
          >
            <PrimaryLink href="#products">Explore Cortexcn</PrimaryLink>
            <SecondaryLink href="/docs/installation">
              Read the docs
            </SecondaryLink>
          </div>
        </div>

        <StackTicker
          className={cn("mt-14 px-0 delay-700 md:mt-16", enterClassName)}
        />
      </div>
    </section>
  );
}
