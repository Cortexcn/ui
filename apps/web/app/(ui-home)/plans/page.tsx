import Link from "next/link";
import type { ReactNode } from "react";

import { PlansQuestions } from "@/components/plans/plans-questions";
import { TemplatePicker } from "@/components/plans/template-picker";
import { JsonLd } from "@/components/seo/json-ld";
import { DuringSale } from "@/components/templates/template-price";
import {
  Container,
  PrimaryLink,
  SecondaryLink,
} from "@/components/ui-home/primitives";
import { PRO_PATH } from "@/lib/pro";
import { PRO_LICENSE } from "@/lib/pro-licenses";
import { breadcrumbJsonLd, HOME_CRUMB, pageMetadata } from "@/lib/seo";
import { formatUsd, SINGLE_TEMPLATE_PRICES } from "@/lib/service-pricing";
import { PRO_CHECKOUT_URL } from "@/lib/site-config";
import { PRICING_ROUTE } from "@/lib/site-url";
import { TEMPLATE_PACK_PRICE } from "@/lib/template-pack";
import {
  ALSO_IN_PRO,
  CARE_COUNT,
  MOST_SAVED,
  PICKER_ITEMS,
} from "@/lib/template-plans";
import { formatPrice, SALE } from "@/lib/template-sale";
import { cn } from "@/lib/utils";

const PACK = formatUsd(TEMPLATE_PACK_PRICE);
const RANGE = `${formatUsd(SINGLE_TEMPLATE_PRICES.from)} to ${formatUsd(SINGLE_TEMPLATE_PRICES.to)}`;

export const metadata = pageMetadata({
  title: "Pricing: Next.js templates and Cortexcn Pro",
  description: `One website template or dashboard for ${RANGE}, or any three for ${PACK} with a year of new ones free. Paid once, with no subscription.`,
  path: PRICING_ROUTE,
  image: { title: "Pricing", section: "Templates and Pro" },
});

const SINGLE_FEATURES = [
  "The full source code, as a Next.js project",
  "1 year of updates to that template",
  "Use it in as many projects as you like, client work included",
  "One purchase covers you and the people you work with",
  `2 months of free maintenance and help moving your data, on the ${CARE_COUNT} templates marked for it`,
];

const PACK_FEATURES = [
  "Every new template we add to this page for 1 year, free",
  "Any three from the list, websites and dashboards",
  "1 year of updates to all of them",
  "Everything that comes with buying one template",
  "Any template after the third is at its own price",
];

const YEAR_STEPS = [
  {
    title: "The day you buy",
    body: "Your three templates are on your purchases page, ready to download. Your year starts.",
  },
  {
    title: "For the next 12 months",
    body: "Each time we add a website template or a dashboard to this page, it is added to your purchases page at no cost.",
  },
  {
    title: "After the year",
    body: "You keep everything you have, the new ones included. Nothing renews and nothing is charged.",
  },
];

const headingClassName =
  "max-w-3xl text-balance font-light font-sentient text-[34px] leading-[1.08] tracking-[-0.05em] md:text-[44px]";
const linkClassName =
  "text-foreground underline underline-offset-4 hover:no-underline";

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-1 size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3 border-border border-t pt-6">
      {items.map((item) => (
        <li className="flex gap-2.5 text-body leading-[1.5]" key={item}>
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Offer({
  title,
  summary,
  price,
  note,
  features,
  best = false,
  children,
}: {
  title: string;
  summary: string;
  price: string;
  note: string;
  features: string[];
  best?: boolean;
  /** The button. */
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-6 rounded-2xl border bg-(--surface) p-6 md:p-8",
        best ? "border-foreground ring-1 ring-foreground" : "border-border",
      )}
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl tracking-[-0.03em]">{title}</h2>
        <p className="text-body">{summary}</p>
      </div>
      <p className="flex flex-col gap-3">
        <span className="font-light font-sentient text-[44px] leading-none tracking-[-0.05em] md:text-[56px]">
          {price}
        </span>
        <span className="text-muted-foreground">{note}</span>
      </p>
      {children}
      <Ticks items={features} />
    </div>
  );
}

/**
 * Every price for the websites, the dashboards, and Pro. It shows as
 * `/pricing` on www.cortexcn.dev and ui.cortexcn.dev (proxy.ts); the Studio
 * site has its own page at that address, for client work.
 */
export default function PlansPage() {
  return (
    <main className="flex flex-col">
      <JsonLd
        data={breadcrumbJsonLd([
          HOME_CRUMB,
          { name: "Pricing", path: PRICING_ROUTE },
        ])}
      />

      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <Container>
          <h1 className="max-w-4xl text-balance font-light font-sentient text-[2.875rem] leading-[1.06] tracking-[-0.05em] md:text-[4rem]">
            Buy one template, or any three for {PACK}.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-body text-lg leading-[1.45]">
            Every price is paid once. There is no subscription and no team plan.
            You download the full Next.js project and keep it.
          </p>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Offer
              features={SINGLE_FEATURES}
              note="Paid once. Each template has its own price."
              price={RANGE}
              summary="For when you know which one you want."
              title="One template"
            >
              <SecondaryLink href="#pick">Choose a template</SecondaryLink>
            </Offer>
            <Offer
              best
              features={PACK_FEATURES}
              note={`Paid once. You save up to ${formatPrice(MOST_SAVED)}.`}
              price={PACK}
              summary="For when you have more than one project, or want what comes next."
              title="Any three"
            >
              <PrimaryLink href="#pick">Pick your three</PrimaryLink>
            </Offer>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="pick-title"
        className="scroll-mt-16 border-border border-t py-16 md:py-24"
        id="pick"
      >
        <Container>
          <h2 className={headingClassName} id="pick-title">
            Pick your templates
          </h2>
          <p className="mt-4 mb-8 max-w-2xl text-body text-lg">
            Add one and pay its price. Add three and pay {PACK} for all of them.
            <DuringSale>
              {" "}
              <span className="text-foreground">
                {SALE.name}: {SALE.percent}% off every single template until{" "}
                {SALE.lastDay}.
              </span>
            </DuringSale>
          </p>
          <TemplatePicker items={PICKER_ITEMS} />
        </Container>
      </section>

      <section
        aria-labelledby="year-title"
        className="bg-foreground py-16 text-background md:py-20"
      >
        <Container>
          <h2 className={headingClassName} id="year-title">
            How the free year works
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {YEAR_STEPS.map((step) => (
              <li
                className="flex flex-col gap-2 border-background/40 border-t pt-5"
                key={step.title}
              >
                <h3 className="text-xl tracking-[-0.02em]">{step.title}</h3>
                <p className="leading-[1.55]">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h2 className={headingClassName}>One license for everyone</h2>
            <p className="max-w-xl text-body text-lg leading-[1.5]">
              We don&apos;t sell seats or a team plan. When you buy a template,
              the people you work with can use it too, on your own projects and
              for your clients.
            </p>
            <p className="max-w-xl text-body text-lg leading-[1.5]">
              The one rule: don&apos;t resell the source code, publish it, or
              pass it on to people outside your team.
            </p>
          </div>
          <div className="flex scroll-mt-24 flex-col gap-5" id="pro">
            <h2 className={headingClassName}>
              Need components, not a whole website?
            </h2>
            <p className="max-w-xl text-body text-lg leading-[1.5]">
              Cortexcn Pro is {formatUsd(PRO_LICENSE.price)}, paid once, with
              updates for life.{" "}
              {`${ALSO_IN_PRO.length} of the websites above are in it too: ${new Intl.ListFormat("en-US").format(ALSO_IN_PRO.map((template) => template.name))}.`}
            </p>
            <Ticks items={PRO_LICENSE.included} />
            <div className="flex flex-wrap gap-3">
              <PrimaryLink href={PRO_CHECKOUT_URL}>
                {PRO_LICENSE.action.label}
              </PrimaryLink>
              <SecondaryLink href={PRO_PATH}>See what is in Pro</SecondaryLink>
            </div>
            <p className="text-body">
              Most of the component library is free.{" "}
              <Link className={linkClassName} href="/docs/components">
                Browse the free components
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="questions-title"
        className="border-border border-t py-16 md:py-24"
      >
        <Container>
          <h2 className={headingClassName} id="questions-title">
            Questions
          </h2>
          <PlansQuestions />
        </Container>
      </section>
    </main>
  );
}
