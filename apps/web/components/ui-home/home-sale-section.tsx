import Link from "next/link";

import {
  DuringSale,
  TemplatePrice,
} from "@/components/templates/template-price";
import { TemplateScreenshotCrop } from "@/components/templates/template-screenshot";
import {
  isPageSection,
  SITE_TEMPLATES,
  type SiteTemplate,
  templateSalePrice,
} from "@/lib/site-templates";
import { SALE } from "@/lib/template-sale";

import { Container, PrimaryLink, SecondaryLink } from "./primitives";
import { SaleCountdown } from "./sale-countdown";
import { SectionHeader } from "./section-header";

const ON_SALE = SITE_TEMPLATES.filter(
  (template) =>
    !isPageSection(template) && templateSalePrice(template) !== undefined,
);

/** The ones in the moving row: websites and dashboards in turn. */
const ROW = [
  "tilthbook",
  "sluicebase",
  "windowseat",
  "rivetmoor",
  "fishtape",
  "switchgrass",
  "pennyweight-dashboard",
  "emberyard",
  "holdfast",
  "heardline",
  "dinproof",
  "trading-dashboard-kit",
].flatMap((slug) => ON_SALE.find((template) => template.slug === slug) ?? []);

function SaleItem({
  template,
  copy,
}: {
  template: SiteTemplate;
  /** The second run of the loop, which repeats the first. */
  copy: boolean;
}) {
  return (
    <li className="w-[17rem] shrink-0 sm:w-[22rem]">
      <Link
        className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        href={`/templates/${template.slug}`}
        tabIndex={copy ? -1 : undefined}
      >
        <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
          <span className="absolute inset-0 transition-transform duration-700 ease-(--ui-ease) group-hover:scale-[1.03] motion-reduce:transition-none">
            <TemplateScreenshotCrop
              image={template.screenshots.card}
              position="50% 0%"
              sizes="(min-width: 640px) 352px, 272px"
            />
          </span>
        </span>
        <span className="mt-3 flex items-baseline justify-between gap-4">
          <span className="truncate underline-offset-4 group-hover:underline">
            {template.name}
          </span>
          <TemplatePrice
            className="tabular-nums"
            price={template.price}
            sale={templateSalePrice(template)}
          />
        </span>
      </Link>
    </li>
  );
}

/**
 * The New Year sale: the discount, the time left, and a moving row of
 * templates with both prices. It leaves the page by itself when the sale ends.
 */
export function HomeSaleSection() {
  return (
    <DuringSale>
      <section className="overflow-hidden py-20 md:py-28" id="sale">
        <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionHeader
              badge={SALE.name}
              lines={[
                { text: `${SALE.percent}% off templates.` },
                { text: `Until ${SALE.lastDay}.`, muted: true },
              ]}
            />
            <p className="mt-6 max-w-lg text-base text-body leading-[1.45] md:text-lg">
              {ON_SALE.length} websites and dashboards are on sale, each a
              Next.js project you own. The price you see is the price at
              checkout, with no code to type.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href="/templates">Shop the sale</PrimaryLink>
              <SecondaryLink href="/dashboard-kits">
                See dashboards
              </SecondaryLink>
            </div>
          </div>
          <SaleCountdown />
        </Container>

        {/* Two equal runs, so the loop has no seam. It rests under the pointer. */}
        <div className="group/row mt-14 flex gap-(--gap) overflow-hidden [--duration:80s] [--gap:1.25rem] motion-reduce:overflow-x-auto md:mt-20">
          {[false, true].map((copy) => (
            <ul
              aria-hidden={copy || undefined}
              aria-label={copy ? undefined : "Templates on sale"}
              className="flex shrink-0 animate-marquee gap-(--gap) motion-reduce:animate-none group-focus-within/row:[animation-play-state:paused] group-hover/row:[animation-play-state:paused]"
              key={String(copy)}
            >
              {ROW.map((template) => (
                <SaleItem copy={copy} key={template.slug} template={template} />
              ))}
            </ul>
          ))}
        </div>
      </section>
    </DuringSale>
  );
}
