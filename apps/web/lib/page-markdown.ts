import { BLOCK_ABOUT } from "@/blocks/about";
import { BLOCK_CATEGORIES, type BlockCategory } from "@/blocks/categories";
import { CATEGORY_ABOUT } from "@/blocks/category-about";
import { type GalleryBlock, getGalleryBlocks } from "@/lib/blocks/gallery";
import { PRO_PATH } from "@/lib/pro";
import { registryJsonUrlForName, shadcnAddItem } from "@/lib/registry-links";
import {
  isDashboardKit,
  isFreeTemplate,
  isPageSection,
  isWebsiteTemplate,
  SITE_TEMPLATES,
  type SiteTemplate,
  templateBuyHref,
  templateLicenseLabel,
  templatePriceText,
} from "@/lib/site-templates";
import { canonicalUrlFor, DOCS_URL, SITE_URL } from "@/lib/site-url";
import {
  templateHeading,
  templateKind,
  templateSearchDescription,
} from "@/lib/template-seo";

/*
 * Markdown copies of the block and template pages, for AI agents: add `.md`
 * to the address, as on the docs pages. They say what the page says, with
 * the install command or the price first, and no preview to run.
 */

/** The markdown copy of a page, such as `/blocks/hero/hero-synapse-01.md`. */
export function pageMarkdownUrl(path: string) {
  return `${canonicalUrlFor(path)}.md`;
}

function list(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

function join(parts: (string | false | undefined)[]) {
  return `${parts.filter(Boolean).join("\n\n")}\n`;
}

export function blockLine(block: GalleryBlock) {
  const access = block.pro ? "Pro" : "Free";
  return `[${block.title}](${pageMarkdownUrl(block.href)}): ${BLOCK_ABOUT[block.slug].kind}. ${access}.`;
}

export function templateLine(template: SiteTemplate) {
  return `[${template.name}](${pageMarkdownUrl(`/templates/${template.slug}`)}): ${templateKind(template) ?? template.summary}. ${templatePriceText(template)}, ${templateLicenseLabel(template)}.`;
}

function blockMarkdown(block: GalleryBlock) {
  const about = BLOCK_ABOUT[block.slug];
  const install = block.pro
    ? `The source comes with Cortexcn Pro: ${SITE_URL}${PRO_PATH}`
    : [
        "Free, MIT licensed. In a React project set up with shadcn/ui, run:",
        `\`\`\`bash\nnpx shadcn@latest add ${shadcnAddItem(block.slug)}\n\`\`\``,
        `Source files as JSON: ${registryJsonUrlForName(block.slug)}`,
      ].join("\n\n");
  return join([
    `# ${block.title}: ${about.kind}`,
    `> ${about.search}`,
    `Source: ${canonicalUrlFor(block.href)}`,
    `## Install\n\n${install}`,
    `## What it is\n\n${about.text}`,
    `## Details\n\n${list(about.points)}`,
    `## Make it yours\n\n${about.edit}`,
    `Category: [${block.categoryName}](${pageMarkdownUrl(`/blocks/${block.categorySlug}`)})`,
  ]);
}

function categoryMarkdown(category: BlockCategory) {
  const about = CATEGORY_ABOUT[category.slug];
  const blocks = getGalleryBlocks().filter(
    (block) => block.categorySlug === category.slug,
  );
  return join([
    `# ${about?.title ?? category.name}`,
    `> ${about?.search ?? category.description}`,
    `Source: ${canonicalUrlFor(`/blocks/${category.slug}`)}`,
    about?.text,
    `## Blocks\n\n${list(blocks.map(blockLine))}`,
  ]);
}

function blocksMarkdown() {
  const blocks = getGalleryBlocks();
  return join([
    "# shadcn/ui blocks for landing pages and dashboards",
    `Source: ${DOCS_URL}/blocks`,
    `Install a free one with \`npx shadcn@latest add ${shadcnAddItem("<name>")}\`. The source of the Pro ones comes with Cortexcn Pro: ${SITE_URL}${PRO_PATH}`,
    ...BLOCK_CATEGORIES.map(
      (category) =>
        `## ${category.name}\n\n${category.description}\n\n${list(
          blocks
            .filter((block) => block.categorySlug === category.slug)
            .map(blockLine),
        )}`,
    ),
  ]);
}

/** The checkout's address, or the download on the template's own page. */
function howToGetIt(template: SiteTemplate) {
  if (isFreeTemplate(template)) {
    return `Free download: ${canonicalUrlFor(`/templates/${template.slug}`)}`;
  }
  const href = templateBuyHref(template);
  return `Buy: ${href.startsWith("/") ? canonicalUrlFor(href) : href}`;
}

function templateMarkdown(template: SiteTemplate) {
  const path = `/templates/${template.slug}`;
  const paged = isDashboardKit(template) || template.pages !== undefined;
  const preview = template.previewUrl
    ? new URL(template.previewUrl, DOCS_URL).href
    : undefined;
  return join([
    `# ${templateHeading(template)}`,
    `> ${templateSearchDescription(template)}`,
    `Source: ${canonicalUrlFor(path)}`,
    list([
      `Price: ${templatePriceText(template)}`,
      `License: ${templateLicenseLabel(template)}`,
      howToGetIt(template),
      ...(preview ? [`Live preview: ${preview}`] : []),
      `Built with: ${template.stack.join(", ")}`,
      `Last updated: ${template.updated}`,
    ]),
    `## What it is\n\n${template.summary}.`,
    `## Features\n\n${list(template.features)}`,
    `## ${paged ? "Pages" : "Sections"}\n\n${list(template.sections)}`,
    `## Make it yours\n\n${template.customize}`,
  ]);
}

function templatesMarkdown() {
  return join([
    "# Next.js website templates and dashboards",
    `Source: ${DOCS_URL}/templates`,
    `## Dashboards\n\n${list(SITE_TEMPLATES.filter(isDashboardKit).map(templateLine))}`,
    `## Websites\n\n${list(
      SITE_TEMPLATES.filter(isWebsiteTemplate).map(templateLine),
    )}`,
    `## Sections\n\n${list(SITE_TEMPLATES.filter(isPageSection).map(templateLine))}`,
  ]);
}

/** Every page with a markdown copy here, by its path. */
export const PAGE_MARKDOWN: Record<string, () => string> = {
  "/blocks": blocksMarkdown,
  "/templates": templatesMarkdown,
  ...Object.fromEntries(
    BLOCK_CATEGORIES.map((category) => [
      `/blocks/${category.slug}`,
      () => categoryMarkdown(category),
    ]),
  ),
  ...Object.fromEntries(
    getGalleryBlocks().map((block) => [block.href, () => blockMarkdown(block)]),
  ),
  ...Object.fromEntries(
    SITE_TEMPLATES.map((template) => [
      `/templates/${template.slug}`,
      () => templateMarkdown(template),
    ]),
  ),
};
