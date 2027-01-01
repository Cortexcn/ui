import Link from "next/link";
import { TemplatePrice } from "@/components/templates/template-price";
import { TemplateScreenshotCrop } from "@/components/templates/template-screenshot";
import { ChevronRightIcon } from "@/components/ui-home/primitives";
import {
  isSectionPack,
  SITE_TEMPLATES,
  templateSalePrice,
} from "@/lib/site-templates";

/** The packs of page sections sold on their own, one line each, above the blocks. */
export function SectionPackLinks() {
  return (
    <ul className="w-full px-4 pb-10 sm:px-6 md:pb-14 lg:px-8">
      {SITE_TEMPLATES.filter(isSectionPack).map((pack) => (
        <li className="border-y" key={pack.slug}>
          <Link
            className="group grid items-center gap-x-8 gap-y-5 py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[11rem_minmax(0,1fr)_auto]"
            href={`/templates/${pack.slug}`}
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-lg border bg-muted">
              <TemplateScreenshotCrop
                image={pack.screenshots.card}
                position="50% 0%"
                sizes="(min-width: 640px) 176px, 100vw"
              />
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="font-medium text-xl tracking-tight underline-offset-4 group-hover:underline">
                {pack.name}
              </span>
              <span className="max-w-3xl text-pretty text-muted-foreground">
                {pack.summary}.
              </span>
            </span>
            <span className="flex items-center gap-2 font-medium">
              <TemplatePrice
                price={pack.price}
                sale={templateSalePrice(pack)}
              />
              <ChevronRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
