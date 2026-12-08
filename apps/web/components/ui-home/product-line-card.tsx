import Link from "next/link";
import type { ReactNode } from "react";

import { type Artwork, Painting } from "./painting";
import { ChevronRightIcon } from "./primitives";

export interface ProductLine {
  name: string;
  /** The line's own page, or a section further down the home page. */
  href: string;
  size: string;
  description: string;
  tag: string;
  glyph: ReactNode;
  /** The painting behind the card. */
  art: Artwork;
}

/** The card's width: four across from lg, two from sm, one on phones. */
const ART_SIZES =
  "(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw";

/** Frosted glass over the painting, readable in both themes. */
const frostedClassName = "bg-background/80 backdrop-blur-md";

/**
 * One product line on a painted card. The glyph and tag float on the
 * painting, and the name, size, and description sit on a frosted panel at the
 * bottom. The whole card is the link to the line's page.
 */
export function ProductLineCard({ line }: { line: ProductLine }) {
  const id = `product-line-${line.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <Link
      aria-describedby={`${id}-description`}
      aria-labelledby={`${id}-name`}
      className="group relative isolate flex h-full min-h-76 flex-col justify-between overflow-hidden rounded-2xl border border-border p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-84"
      href={line.href}
    >
      <Painting
        art={line.art}
        className="-z-10 transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
        sizes={ART_SIZES}
      />

      {/*
        The glyph and tag share the panel text's 24px inset, so the glyph
        lines up with the name and the tag with the arrow. The tag sits on
        the glyph's middle.
      */}
      <div className="flex items-center justify-between gap-3 p-4">
        <span
          className={`flex size-10 items-center justify-center rounded-[10px] text-foreground shadow-black/5 shadow-sm ${frostedClassName}`}
        >
          {line.glyph}
        </span>
        <span
          className={`rounded-[4px] px-1.5 py-1 font-medium text-[11px] text-foreground uppercase leading-none tracking-[0.06em] ${frostedClassName}`}
        >
          {line.tag}
        </span>
      </div>

      <div
        className={`flex flex-col gap-1.5 rounded-xl border border-border/60 p-4 shadow-black/5 shadow-lg ${frostedClassName} dark:bg-background/85`}
      >
        <span className="flex items-center justify-between gap-2">
          <span className="text-xl tracking-[-0.02em]" id={`${id}-name`}>
            {line.name}
          </span>
          <ChevronRightIcon className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none" />
        </span>
        <span className="font-mono text-muted-foreground text-xs">
          {line.size}
        </span>
        <span
          className="mt-1 text-body text-sm leading-[1.45]"
          id={`${id}-description`}
        >
          {line.description}
        </span>
      </div>
    </Link>
  );
}
