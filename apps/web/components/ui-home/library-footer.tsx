import Link from "next/link";

import { CortexcnLogo } from "@/components/icons/cortexcn";
import { ProductCredit } from "@/components/product-credit";
import { VersionTag } from "@/components/version-tag";
import { CONTACT_EMAIL } from "@/lib/contact-details";
import { type CatalogGroup, FOOTER_CATALOG } from "./footer-catalog";
import { ChevronRightIcon, Container } from "./primitives";

export interface FooterLink {
  label: string;
  href: string;
}

/** Ends in a file extension, like /llms.txt or /r/registry.json. */
const FILE_PATH_RE = /\.\w+$/;

/** Static files and other domains need a plain anchor; pages get client navigation. */
export function FooterAnchor({ link }: { link: FooterLink }) {
  const className = "text-body text-sm transition-colors hover:text-foreground";
  const isPage = link.href.startsWith("/") && !FILE_PATH_RE.test(link.href);

  return isPage ? (
    <Link className={className} href={link.href}>
      {link.label}
    </Link>
  ) : (
    <a className={className} href={link.href}>
      {link.label}
    </a>
  );
}

/** A small yellow pill beside what shipped in the last week. */
function NewPill() {
  return (
    <span className="shrink-0 rounded-full bg-(--cta) px-1.5 py-0.5 font-medium text-(--cta-foreground) text-[10px] leading-none">
      New
    </span>
  );
}

/** One group of a footer column: a title, its links, and an "All ..." link. */
function CatalogGroupList({ group }: { group: CatalogGroup }) {
  const id = `footer-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="min-w-0">
      <h2 className="font-medium text-foreground text-sm" id={id}>
        {group.title}
      </h2>
      <ul aria-labelledby={id} className="mt-4 flex flex-col gap-2.5">
        {group.links.map((link) => (
          <li className="flex min-w-0 items-center gap-2" key={link.href}>
            <FooterAnchor link={link} />
            {link.isNew ? <NewPill /> : null}
          </li>
        ))}
        {group.all ? (
          <li>
            <Link
              className="group inline-flex items-center gap-1 font-medium text-foreground text-sm"
              href={group.all.href}
            >
              {group.all.label}
              <ChevronRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

export function LibraryFooter() {
  return (
    <footer className="border-border border-t">
      <Container className="flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between md:py-14">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <Link className="flex items-center gap-2.5" href="/">
              <CortexcnLogo size={24} theme="auto" />
              <span className="font-medium text-lg tracking-[-0.02em]">
                Cortexcn
              </span>
            </Link>
            <VersionTag className="text-xs" />
          </div>
          <p className="max-w-xs text-body text-sm leading-[1.5]">
            React components, charts, and blocks for shadcn/ui. Install them
            with the CLI or your AI agent, and own the code.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <ProductCredit />
          <a
            className="text-foreground text-sm underline-offset-4 hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </Container>

      {/*
        Everything Cortexcn makes, by name: six columns from lg, each holding
        one or more groups that close on a link to all of it.
      */}
      <Container className="border-border border-t py-12 md:py-14">
        <nav
          aria-label="Everything in Cortexcn"
          className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-6"
        >
          {FOOTER_CATALOG.map((column) => (
            <div
              className="flex min-w-0 flex-col gap-10"
              key={column.map((group) => group.title).join("-")}
            >
              {column.map((group) => (
                <CatalogGroupList group={group} key={group.title} />
              ))}
            </div>
          ))}
        </nav>
      </Container>

      <Container className="flex flex-col items-center gap-8 border-border border-t py-10 text-center md:py-12">
        <p className="text-muted-foreground text-sm">
          © Cortexcn 2026. All rights reserved.
        </p>
        <FooterWordmark />
      </Container>
    </footer>
  );
}

/**
 * The logo and name that close the footer, as wide as the footer's content:
 * the logo starts at its left edge and the name ends at its right. The type
 * is sized from the container's width, so the pair spans it at every size.
 */
export function FooterWordmark() {
  return (
    <div className="@container w-full">
      <div className="flex items-center justify-between text-[19.8cqw] leading-none">
        <CortexcnLogo className="size-[1em]" size={356} theme="auto" />
        <span className="font-medium text-foreground tracking-[-0.06em]">
          Cortexcn
        </span>
      </div>
    </div>
  );
}
