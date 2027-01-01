import type { Metadata } from "next";
import { Suspense } from "react";
import {
  BlockGallery,
  BlockGalleryView,
} from "@/components/blocks/block-gallery";
import { BlocksHero } from "@/components/blocks/blocks-hero";
import { PageSectionLinks } from "@/components/blocks/page-section-links";
import { JsonLd } from "@/components/seo/json-ld";
import { getGalleryBlocks, getGalleryCategories } from "@/lib/blocks/gallery";
import { HOME_CRUMB, pageJsonLd, pageMetadata } from "@/lib/seo";

const BLOCKS = getGalleryBlocks();

const DESCRIPTION = `${BLOCKS.length} shadcn/ui blocks with live previews: heroes, features, galleries, chart groups, stat cards, and dashboards, for React and Tailwind CSS.`;

export const metadata: Metadata = pageMetadata({
  title: "shadcn/ui blocks for landing pages and dashboards",
  description: DESCRIPTION,
  path: "/blocks",
  image: { title: "Blocks for every page, ready to ship" },
  markdown: true,
});

export default function BlocksPage() {
  const blocks = BLOCKS;
  const categories = getGalleryCategories();
  const pro = blocks.filter((block) => block.pro).length;

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          name: "shadcn/ui blocks",
          description: DESCRIPTION,
          crumbs: [HOME_CRUMB, { name: "Blocks", path: "/blocks" }],
          items: BLOCKS.map((block) => ({
            name: block.title,
            path: block.href,
          })),
        })}
      />
      <BlocksHero free={blocks.length - pro} pro={pro} total={blocks.length} />
      <PageSectionLinks />

      <section
        className="relative w-full scroll-mt-28 pb-16 md:pb-24"
        id="blocks"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {/* The URL holds the filters, so the static HTML is the unfiltered
              gallery and the client swaps in the filtered one. */}
          <Suspense
            fallback={
              <BlockGalleryView blocks={blocks} categories={categories} />
            }
          >
            <BlockGallery blocks={blocks} categories={categories} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
