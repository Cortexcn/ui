import { Icon } from "@cortexcn/icons";
import type { Metadata } from "next";
import Link from "next/link";
import { BlocksPageHeader } from "@/components/blocks/blocks-page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { TemplateRow } from "@/components/templates/template-row";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { HOME_CRUMB, pageJsonLd, pageMetadata } from "@/lib/seo";
import { formatUsd } from "@/lib/service-pricing";
import { PRICING_PATH } from "@/lib/site-config";
import {
  isDashboardKit,
  isDirectTemplate,
  SITE_TEMPLATES,
} from "@/lib/site-templates";
import { TEMPLATE_PACK_PRICE } from "@/lib/template-pack";
import { templateHeading } from "@/lib/template-seo";

const DASHBOARDS = SITE_TEMPLATES.filter(isDashboardKit);

/** The kits built from Cortexcn components, which a pack of three can hold. */
const KITS = DASHBOARDS.filter((kit) => !isDirectTemplate(kit));

/** Full-screen apps with code of their own, each with its own checkout. */
const APPS = DASHBOARDS.filter(isDirectTemplate);

const DESCRIPTION =
  "Complete dashboards for Next.js, from invoicing and trading to databases and online courses. Each one has every page, typed sample data, and tests, so you swap in your data and ship it as your product's dashboard.";

const SEARCH_DESCRIPTION =
  "Next.js dashboard templates for invoicing, trading, HR, finance, voice AI, databases, and courses, with typed sample data and light and dark mode.";

export const metadata: Metadata = pageMetadata({
  title: "Next.js dashboard templates for shadcn/ui",
  description: SEARCH_DESCRIPTION,
  path: "/dashboard-kits",
});

/** What every kit in `KITS` ships with, beside the kit itself. */
const INCLUDED = [
  {
    icon: "IconBlocks",
    title: "Cortexcn components",
    body: "Installed from the Cortexcn registry with the shadcn CLI, so you can update them and add more with one command.",
  },
  {
    icon: "IconCodeLines",
    title: "One place to connect your data",
    body: "Typed records for people, projects, and tasks, read through one provider that you point at your API.",
  },
  {
    icon: "IconFileText",
    title: "Demo data and tests",
    body: "A demo workspace with real problems in it, and Vitest checks for the rules that find them.",
  },
  {
    icon: "IconColorPalette",
    title: "One theme, both modes",
    body: "Colors and corners in one file, light and dark mode, keyboard support, and layouts for phones and tablets.",
  },
] as const;

export default function DashboardKitsPage() {
  return (
    <main className="flex flex-1 flex-col pb-16 md:pb-24">
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          name: "Next.js dashboard templates",
          description: SEARCH_DESCRIPTION,
          crumbs: [
            HOME_CRUMB,
            { name: "Dashboard Kits", path: "/dashboard-kits" },
          ],
          items: DASHBOARDS.map((kit) => ({
            name: templateHeading(kit),
            path: `/templates/${kit.slug}`,
          })),
        })}
      />
      <section className="relative w-full pb-8">
        <div className="container mx-auto flex w-full flex-col gap-6">
          <BlocksPageHeader
            action={
              <p className="max-w-3xl text-foreground/85 text-sm">
                Pay once per kit, or get{" "}
                <Link
                  className="text-foreground underline underline-offset-4 hover:no-underline"
                  href={PRICING_PATH}
                >
                  any three for {formatUsd(TEMPLATE_PACK_PRICE)}
                </Link>
                . The full-screen apps are sold on their own. Looking for a
                landing page instead? See the{" "}
                <Link
                  className="text-foreground underline underline-offset-4 hover:no-underline"
                  href="/templates"
                >
                  templates
                </Link>
                .
              </p>
            }
            description={DESCRIPTION}
            descriptionClassName="text-foreground/90"
            title="Dashboard Kits"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard Kits</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      <section
        aria-label="Full-screen apps"
        className="container mx-auto w-full divide-y"
      >
        {APPS.map((app) => (
          <TemplateRow key={app.slug} template={app} />
        ))}
      </section>

      <section
        aria-labelledby="included-title"
        className="border-y bg-muted/30"
      >
        <div className="container mx-auto flex w-full flex-col gap-6 py-10">
          <h2
            className="font-semibold text-xl tracking-tight"
            id="included-title"
          >
            In every Cortexcn kit
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item) => (
              <li className="flex flex-col gap-2" key={item.title}>
                <span className="flex size-9 items-center justify-center rounded-lg border bg-background">
                  <Icon className="size-4" name={item.icon} />
                </span>
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Kits" className="container mx-auto w-full divide-y">
        {KITS.map((kit) => (
          <TemplateRow key={kit.slug} template={kit} />
        ))}
      </section>
    </main>
  );
}
