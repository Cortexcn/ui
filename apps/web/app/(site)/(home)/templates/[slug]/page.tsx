import { Icon } from "@cortexcn/icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DocsCodeBlock } from "@/components/docs/docs-code-block";
import { JsonLd } from "@/components/seo/json-ld";
import { TemplateBadge } from "@/components/templates/template-badge";
import {
  BuyPrice,
  DuringSale,
  TemplatePrice,
} from "@/components/templates/template-price";
import { TemplateScreenshot } from "@/components/templates/template-screenshot";
import {
  TemplateShotRail,
  TemplateStack,
} from "@/components/templates/template-shots";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { PRO_PRICING_PATH } from "@/lib/pro";
import {
  breadcrumbJsonLd,
  HOME_CRUMB,
  pageMetadata,
  productJsonLd,
} from "@/lib/seo";
import { formatUsd, PRO_LICENSE_PRICE } from "@/lib/service-pricing";
import { PRICING_PATH } from "@/lib/site-config";
import {
  formatTemplateDate,
  getSiteTemplate,
  isDashboardKit,
  isDirectTemplate,
  isFreeTemplate,
  isPageSection,
  isProTemplate,
  isSoldAlone,
  SITE_TEMPLATES,
  type SiteTemplate,
  SOLO_PERKS,
  templateArchiveName,
  templateBuyHref,
  templateDownloadPath,
  templateLicenseLabel,
  templatePartCount,
  templatePriceLabel,
  templateSalePrice,
} from "@/lib/site-templates";
import { DOCS_URL } from "@/lib/site-url";
import { TEMPLATE_PACK_PRICE } from "@/lib/template-pack";
import { isSaleOn, SALE, salePercent } from "@/lib/template-sale";
import {
  relatedTemplates,
  templateHeading,
  templateKind,
  templateSearchDescription,
  templateSearchTitle,
} from "@/lib/template-seo";
import { cn } from "@/lib/utils";

interface TemplatePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SITE_TEMPLATES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TemplatePageProps): Promise<Metadata> {
  const template = getSiteTemplate((await params).slug);
  if (!template) {
    notFound();
  }
  return pageMetadata({
    title: templateSearchTitle(template),
    description: templateSearchDescription(template),
    path: `/templates/${template.slug}`,
    image: { alt: `The first screen of the ${template.name} template` },
    markdown: true,
  });
}

/** "2 months of free maintenance and help migrating your data" */
const SOLO_PERKS_LINE = SOLO_PERKS.map((perk, index) =>
  index === 0 ? perk : perk.charAt(0).toLowerCase() + perk.slice(1),
).join(" and ");

/** What kind of site it is, for the Specs list. */
function layoutLabel(template: SiteTemplate) {
  if (isDashboardKit(template)) {
    return "Dashboard app";
  }
  if (isPageSection(template)) {
    return "One page section";
  }
  return template.pages ? "Multi-page site" : "One page";
}

/** Where a static export of any template can go, besides Vercel. */
const HOSTS = ["Vercel", "Netlify", "Cloudflare Pages", "Any static host"];

function SideSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2.5 border-b pb-5 last:border-b-0">
      <h2 className="font-medium text-sm">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-4 text-muted-foreground text-sm marker:text-foreground/30">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * The same CSS-only entrance as the landing page and /blocks heroes, so the
 * header animates in before hydration and rests for reduced motion.
 */
const ENTER =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

/** Buy or download, the live preview, and the Pro offer. */
function ActionBar({ template }: { template: SiteTemplate }) {
  const free = isFreeTemplate(template);
  const buyHref = templateBuyHref(template);
  const sale = templateSalePrice(template);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {free ? (
        <Button
          nativeButton={false}
          render={
            // A plain anchor: the zip is a file, not a page to navigate to.
            // biome-ignore lint/a11y/useAnchorContent: Base UI merges Button children into this anchor
            <a download href={templateDownloadPath(template)} />
          }
          size="lg"
        >
          <Icon data-icon="inline-start" name="IconFileDownload" />
          Download free
        </Button>
      ) : (
        <Button
          nativeButton={false}
          render={
            buyHref.startsWith("/") ? (
              <Link href={buyHref} />
            ) : (
              // biome-ignore lint/a11y/useAnchorContent: Base UI merges Button children into this anchor
              <a href={buyHref} rel="noopener" target="_blank" />
            )
          }
          size="lg"
        >
          <Icon data-icon="inline-start" name="IconShoppingBag1" />
          {isProTemplate(template) && !isSoldAlone(template) ? (
            "Get it with Pro"
          ) : (
            <BuyPrice price={template.price} sale={sale} />
          )}
        </Button>
      )}
      {template.previewUrl ? (
        <Button
          nativeButton={false}
          render={
            // biome-ignore lint/a11y/useAnchorContent: Base UI merges Button children into this anchor
            <a href={template.previewUrl} rel="noopener" target="_blank" />
          }
          size="lg"
          variant="outline"
        >
          <Icon data-icon="inline-start" name="IconArrowUpRight" />
          Preview demo
        </Button>
      ) : null}
      {sale === undefined ? null : (
        <DuringSale>
          <p className="rounded-md border bg-background px-3 py-2 text-muted-foreground text-sm">
            <span className="font-medium text-foreground">
              {salePercent(template.price, sale)}% off until {SALE.lastDay}
            </span>
            , then {templatePriceLabel(template)}
          </p>
        </DuringSale>
      )}
      {isDirectTemplate(template) ? (
        <p className="rounded-md border bg-background px-3 py-2 text-muted-foreground text-sm">
          Dodo Payments takes the payment and gives you the zip right after
        </p>
      ) : null}
      {!isDirectTemplate(template) &&
      (isDashboardKit(template) || isSoldAlone(template)) ? (
        <Link
          className="rounded-md border bg-background px-3 py-2 text-muted-foreground text-sm transition-colors hover:bg-muted hover:text-foreground"
          href={`${PRICING_PATH}#pick`}
        >
          Or{" "}
          <span className="font-medium underline underline-offset-4">
            any three for {formatUsd(TEMPLATE_PACK_PRICE)}
          </span>
        </Link>
      ) : null}
      {template.soloOnly ? (
        <p className="rounded-md border bg-background px-3 py-2 text-muted-foreground text-sm">
          Comes with{" "}
          <span className="font-medium text-foreground">{SOLO_PERKS_LINE}</span>
        </p>
      ) : null}
      {isSoldAlone(template) && isProTemplate(template) ? (
        <Link
          className="rounded-md border bg-background px-3 py-2 text-muted-foreground text-sm transition-colors hover:bg-muted hover:text-foreground"
          href={PRO_PRICING_PATH}
        >
          Or get it with Pro, for{" "}
          <span className="font-medium underline underline-offset-4">
            {formatUsd(PRO_LICENSE_PRICE)}
          </span>
        </Link>
      ) : null}
    </div>
  );
}

/** What another template costs, on sale or not. */
function RelatedPrice({ template }: { template: SiteTemplate }) {
  const sale = templateSalePrice(template);
  return sale === undefined ? (
    templatePriceLabel(template)
  ) : (
    <TemplatePrice price={template.price} sale={sale} />
  );
}

/** Three more templates of the same kind, each linked with what it is. */
function RelatedTemplates({ template }: { template: SiteTemplate }) {
  return (
    <section className="border-t">
      <div className="container mx-auto flex w-full flex-col gap-6 py-12 md:py-16">
        <h2 className="font-semibold text-2xl tracking-tight">
          {isDashboardKit(template)
            ? "More dashboard templates"
            : "More website templates"}
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedTemplates(template).map((related) => (
            <li key={related.slug}>
              <Link
                className="group flex flex-col gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
                href={`/templates/${related.slug}`}
              >
                <span className="overflow-hidden rounded-xl border shadow-xs transition-shadow group-hover:shadow-md">
                  <TemplateScreenshot
                    alt=""
                    image={related.screenshots.card}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  />
                </span>
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-medium">{related.name}</span>
                  <span className="shrink-0 text-muted-foreground text-sm">
                    <RelatedPrice template={related} />
                  </span>
                </span>
                <span className="text-muted-foreground text-sm">
                  {templateKind(related) ?? `${related.summary}.`}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The price for search engines, on templates that can be had without Pro. */
function PriceData({ template }: { template: SiteTemplate }) {
  if (isProTemplate(template) && !isSoldAlone(template)) {
    return null;
  }
  const sale = isSaleOn() ? templateSalePrice(template) : undefined;
  return (
    <JsonLd
      data={productJsonLd({
        name: templateHeading(template),
        description: `${template.summary}.`,
        path: `/templates/${template.slug}`,
        image: [new URL(template.screenshots.card.light.src, DOCS_URL).href],
        price: sale ?? template.price,
        priceValidUntil: sale === undefined ? undefined : SALE.lastDate,
      })}
    />
  );
}

/** The steps from the zip to a running site, or to a section in your own. */
function gettingStarted(template: SiteTemplate) {
  const free = isFreeTemplate(template);
  const direct = isDirectTemplate(template);
  const section = isPageSection(template);
  const folder = templateArchiveName(template);
  return [
    free
      ? {
          title: "Download and unzip",
          body: `You get a ${folder} folder with the whole project inside.`,
        }
      : {
          title: "Buy and unzip",
          body: `Pay once and you get a zip with a ${folder} folder and the whole project inside.`,
        },
    {
      title: "Install and run it",
      body: direct
        ? "You need Bun and Node.js 20.9 or newer."
        : "Use pnpm, npm, or any package manager you like.",
      code: direct
        ? `cd ${folder}\nbun install\nbun run dev`
        : `cd ${folder}\npnpm install\npnpm dev`,
    },
    {
      title: "Make it yours",
      body:
        direct && !section
          ? `${template.customize} The README lists every file, and the two lines to remove so search engines can find your site.`
          : template.customize,
    },
    section
      ? {
          title: "Copy it into your site",
          body: "Copy the folder of the section and the small lib folder into a React project with Tailwind CSS 4, then place the component on your page. The README has every step.",
        }
      : {
          title: "Deploy",
          body: "Push the folder to GitHub and import it on Vercel, or build it as a static site for any host. No environment variables are needed.",
        },
  ];
}

/** What the large picture shows: the text for it, and the line under it. */
function pictureText(template: SiteTemplate) {
  if (isDashboardKit(template)) {
    return {
      alt: `The overview page of the ${template.name} on a desktop`,
      caption:
        "The overview page on a desktop. The live preview has every page.",
    };
  }
  if (isPageSection(template)) {
    return {
      alt: `The whole ${template.name} section on a desktop`,
      caption: "The whole section on a desktop. It moves in the live preview.",
    };
  }
  return {
    alt: `The whole ${template.name} home page on a desktop`,
    caption: "The whole page on a desktop, from the hero to the footer.",
  };
}

export default async function TemplatePage({ params }: TemplatePageProps) {
  const template = getSiteTemplate((await params).slug);
  if (!template) {
    notFound();
  }

  const free = isFreeTemplate(template);
  const direct = isDirectTemplate(template);
  const section = isPageSection(template);
  const steps = gettingStarted(template);
  const kit = isDashboardKit(template);
  const picture = pictureText(template);
  const paged = kit || template.pages !== undefined;
  const pagesOrSections = paged ? "Pages" : "Sections";
  const partsTitle = section ? "What is in it" : pagesOrSections;
  const specs = [
    ["Released", formatTemplateDate(template.released)],
    ["Last updated", formatTemplateDate(template.updated)],
    [pagesOrSections, String(templatePartCount(template))],
    ["Layout", layoutLabel(template)],
    ["License", templateLicenseLabel(template)],
  ];

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd
        data={breadcrumbJsonLd([
          HOME_CRUMB,
          { name: "Templates", path: "/templates" },
          { name: template.name, path: `/templates/${template.slug}` },
        ])}
      />
      <PriceData template={template} />

      <section className="container mx-auto flex w-full flex-col gap-6 pt-10 pb-6 md:pt-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            className={cn(
              "w-40 shrink-0 overflow-hidden rounded-lg border shadow-xs",
              ENTER,
            )}
          >
            <TemplateScreenshot
              alt=""
              image={template.screenshots.card}
              sizes="160px"
            />
          </div>
          <div className="flex min-w-0 flex-col items-start gap-3">
            <TemplateBadge
              className={cn("delay-100", ENTER)}
              template={template}
            />
            <h1
              className={cn(
                "text-balance font-bold text-3xl tracking-tight delay-100 md:text-4xl",
                ENTER,
              )}
            >
              {templateHeading(template)}
            </h1>
            <p
              className={cn(
                "max-w-3xl text-pretty text-lg text-muted-foreground leading-relaxed delay-200",
                ENTER,
              )}
            >
              {template.summary}.
            </p>
          </div>
        </div>
        <Breadcrumb className={cn("delay-300", ENTER)}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/templates" />}>
                Templates
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{template.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <div className="border-y bg-muted/30 py-3">
        <div className={cn("container mx-auto delay-300", ENTER)}>
          <ActionBar template={template} />
        </div>
      </div>

      <section className="container mx-auto grid w-full gap-10 py-10 lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)_8.75rem]">
        <aside className="flex flex-col gap-5 lg:self-start">
          <SideSection title="Versions">
            <ul className="flex flex-col gap-1.5 text-sm">
              <li className="flex items-center gap-2">
                <Icon className="size-4" name="IconCheckmark1" />
                Next.js, included
              </li>
              {direct ? null : (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Icon className="size-4" name="IconClock" />
                  Astro and Angular, coming soon
                </li>
              )}
            </ul>
          </SideSection>
          <SideSection title="Specs">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
              {specs.map(([label, value]) => (
                <div className="contents" key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </SideSection>
          <SideSection title="Tech stack">
            <TemplateStack stack={template.stack} />
          </SideSection>
          <SideSection title="Features">
            <BulletList items={template.features} />
          </SideSection>
          <SideSection title={partsTitle}>
            <BulletList items={template.sections} />
          </SideSection>
          {section ? null : (
            <SideSection title="Deployment">
              <p className="text-muted-foreground text-sm">
                Runs as a Next.js app on Vercel, or builds as a static site for
                any host.
              </p>
              <BulletList items={HOSTS} />
            </SideSection>
          )}
        </aside>

        <figure className="min-w-0">
          <div className="overflow-hidden rounded-xl border shadow-sm">
            <TemplateScreenshot
              alt={picture.alt}
              image={template.screenshots.desktop}
              sizes="(min-width: 1280px) 760px, (min-width: 1024px) 65vw, 100vw"
            />
          </div>
          <figcaption className="mt-3 text-muted-foreground text-sm">
            {picture.caption}
          </figcaption>
        </figure>

        <div className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
          <TemplateShotRail template={template} />
        </div>
      </section>

      <section className="border-t">
        <div className="container mx-auto grid w-full gap-10 py-12 md:py-16 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-3">
            <h2 className="font-semibold text-2xl tracking-tight">
              Get started
            </h2>
            {free ? (
              <p className="text-muted-foreground text-sm">
                Free under the MIT license. Use it for yourself or your clients
                and change anything you like.
              </p>
            ) : (
              <p className="text-muted-foreground text-sm">
                {isProTemplate(template) && !isSoldAlone(template)
                  ? "Included with Cortexcn Pro, with updates."
                  : `Paid once${direct ? "" : ", with updates"}.`}{" "}
                Use it for as many sites as you like, for yourself or your
                clients, and change anything. Please don't resell or share the
                template itself.
              </p>
            )}
            {direct ? (
              <p className="text-muted-foreground text-sm">
                Sold on its own. Cortexcn Pro and the pack of three do not
                include it. The company and its numbers are made up for the
                demo.
              </p>
            ) : null}
            {template.soloOnly ? (
              <p className="text-muted-foreground text-sm">
                Sold on its own or as one of any three for{" "}
                {formatUsd(TEMPLATE_PACK_PRICE)}. Cortexcn Pro does not include
                it. It comes with {SOLO_PERKS_LINE}.{" "}
                <Link
                  className="underline underline-offset-4 hover:text-foreground"
                  href="/contact"
                >
                  Write to us
                </Link>{" "}
                after you buy and we will get started.
              </p>
            ) : null}
          </div>
          <ol className="flex flex-col gap-6">
            {steps.map((step, index) => (
              <li className="flex gap-4" key={step.title}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs">
                  {index + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2 pt-0.5">
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="text-muted-foreground">{step.body}</p>
                  {step.code ? (
                    <DocsCodeBlock
                      className="rounded-lg border"
                      code={step.code}
                      lang="bash"
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RelatedTemplates template={template} />
    </main>
  );
}
