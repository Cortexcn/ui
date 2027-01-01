import Link from "next/link";
import { TemplatePrice } from "@/components/templates/template-price";
import { TemplateScreenshotCrop } from "@/components/templates/template-screenshot";
import {
  isPageSection,
  SITE_TEMPLATES,
  templateSalePrice,
} from "@/lib/site-templates";

/** The page sections sold one by one, side by side above the blocks. */
export function PageSectionLinks() {
  return (
    <section
      aria-labelledby="page-sections"
      className="w-full px-4 pb-12 sm:px-6 md:pb-16 lg:px-8"
    >
      <h2
        className="border-t pt-6 pb-5 font-medium text-xl tracking-tight"
        id="page-sections"
      >
        Animated sections, sold one by one
      </h2>
      <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 xl:grid-cols-4">
        {SITE_TEMPLATES.filter(isPageSection).map((section) => (
          <li key={section.slug}>
            <Link
              className="group flex flex-col gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              href={`/templates/${section.slug}`}
            >
              <span className="relative block aspect-[16/10] overflow-hidden rounded-lg border bg-muted">
                <TemplateScreenshotCrop
                  image={section.screenshots.card}
                  position="50% 0%"
                  sizes="(min-width: 1280px) 24vw, (min-width: 640px) 47vw, 95vw"
                />
              </span>
              <span className="flex items-baseline justify-between gap-4 font-medium">
                <span className="underline-offset-4 group-hover:underline">
                  {section.name}
                </span>
                <TemplatePrice
                  price={section.price}
                  sale={templateSalePrice(section)}
                />
              </span>
              <span className="text-pretty text-muted-foreground text-sm">
                {section.summary}.
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
