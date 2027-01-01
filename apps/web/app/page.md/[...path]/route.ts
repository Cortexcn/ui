import { notFound } from "next/navigation";

import { markdownResponse } from "@/lib/llms";
import { PAGE_MARKDOWN } from "@/lib/page-markdown";
import { canonicalUrlFor } from "@/lib/site-url";

/*
 * Markdown copy of a block or template page. next.config rewrites
 * `/blocks/<path>.md` and `/templates/<slug>.md` here, as it does the docs.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGE_MARKDOWN).map((path) => ({
    path: path.slice(1).split("/"),
  }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const path = `/${(await params).path.join("/")}`;
  const markdown = PAGE_MARKDOWN[path];
  if (!markdown) {
    notFound();
  }
  return markdownResponse(markdown(), canonicalUrlFor(path));
}
