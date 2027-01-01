import versions from "@/lib/share-images.json";
import { canonicalUrlFor } from "@/lib/site-url";

/*
 * Share images made ahead of time: a card with a real picture of the page,
 * in public/share, one per page. share-images.json lists them, with a hash of
 * each file, so a changed picture gets a new address and no site shows an old
 * one. A page that is not in the list gets the card /og draws (lib/og.ts).
 */

const VERSIONS: Record<string, string> = versions;

/** Absolute URL of the picture made for a page, on the page's own host. */
export function madeShareImageUrl(path: string) {
  const page = new URL(canonicalUrlFor(path));
  const site = page.host.split(".")[0];
  const key = `${site}${page.pathname === "/" ? "" : page.pathname}`;
  const version = VERSIONS[key];
  return version
    ? new URL(`/share/${key}.jpg?v=${version}`, page).href
    : undefined;
}
