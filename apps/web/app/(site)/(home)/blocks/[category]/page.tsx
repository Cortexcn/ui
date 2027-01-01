import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BLOCK_CATEGORIES,
  type BlockCategory,
  getBlockCategory,
} from "@/blocks/categories";
import { CATEGORY_ABOUT } from "@/blocks/category-about";
import { BlockCards } from "@/components/blocks/block-gallery";
import { JsonLd } from "@/components/seo/json-ld";
import { type GalleryBlock, getGalleryBlocks } from "@/lib/blocks/gallery";
import { HOME_CRUMB, pageJsonLd, pageMetadata } from "@/lib/seo";

interface BlockCategoryPageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOCK_CATEGORIES.map((category) => ({ category: category.slug }));
}

async function findCategory(params: BlockCategoryPageProps["params"]) {
  const category = getBlockCategory((await params).category);
  if (!category) {
    notFound();
  }
  return { category, about: aboutCategory(category) };
}

function aboutCategory(category: BlockCategory) {
  return (
    CATEGORY_ABOUT[category.slug] ?? {
      title: `shadcn/ui ${category.name.toLowerCase()} blocks`,
      search: category.description,
      text: category.description,
    }
  );
}

export async function generateMetadata({
  params,
}: BlockCategoryPageProps): Promise<Metadata> {
  const { category, about } = await findCategory(params);
  return pageMetadata({
    title: about.title,
    description: about.search,
    path: `/blocks/${category.slug}`,
    image: { section: "Blocks" },
    markdown: true,
  });
}

/** "7 blocks: 3 free, 4 with Cortexcn Pro." */
function countLine(blocks: GalleryBlock[]) {
  const pro = blocks.filter((block) => block.pro).length;
  const free = blocks.length - pro;
  const total = `${blocks.length} ${blocks.length === 1 ? "block" : "blocks"}`;
  if (pro === 0) {
    return `${total}, free.`;
  }
  return free === 0
    ? `${total}, with Cortexcn Pro.`
    : `${total}: ${free} free, ${pro} with Cortexcn Pro.`;
}

/** Every block of one category, and how to pick between them. */
export default async function BlockCategoryPage({
  params,
}: BlockCategoryPageProps) {
  const { category, about } = await findCategory(params);
  const blocks = getGalleryBlocks().filter(
    (block) => block.categorySlug === category.slug,
  );

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          name: about.title,
          description: about.search,
          crumbs: [
            HOME_CRUMB,
            { name: "Blocks", path: "/blocks" },
            { name: category.name, path: `/blocks/${category.slug}` },
          ],
          items: blocks.map((block) => ({
            name: block.title,
            path: block.href,
          })),
        })}
      />
      <section className="container mx-auto w-full pt-10 md:pt-14">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-muted-foreground text-sm"
        >
          <Link
            className="transition-colors hover:text-foreground"
            href="/blocks"
          >
            Blocks
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="truncate text-foreground">
            {category.name}
          </span>
        </nav>
        <h1 className="mt-6 max-w-4xl text-balance font-light font-sentient text-[2.75rem] leading-[1.05] tracking-[-0.05em] md:text-6xl">
          {about.title}
        </h1>
        <p className="mt-5 max-w-3xl text-pretty text-lg text-muted-foreground leading-relaxed">
          {category.description} {countLine(blocks)}
        </p>
      </section>

      <section
        aria-label={`${category.name} blocks`}
        className="container mx-auto w-full py-12 md:py-16"
      >
        <BlockCards blocks={blocks} />
      </section>

      <section className="border-t">
        <div className="container mx-auto grid w-full gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <h2 className="text-balance font-light font-sentient text-3xl tracking-[-0.04em] md:text-4xl">
            Which one to use
          </h2>
          <p className="max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
            {about.text}
          </p>
        </div>
      </section>

      <nav
        aria-label="Other block categories"
        className="container mx-auto w-full border-t py-12 md:py-16"
      >
        <h2 className="font-medium text-sm">Other blocks</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {BLOCK_CATEGORIES.filter(({ slug }) => slug !== category.slug).map(
            ({ slug, name }) => (
              <li key={slug}>
                <Link
                  className="inline-flex h-9 items-center rounded-full border border-border px-4 font-medium text-muted-foreground text-sm transition-colors hover:bg-muted/60 hover:text-foreground"
                  href={`/blocks/${slug}`}
                >
                  {name}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </main>
  );
}
