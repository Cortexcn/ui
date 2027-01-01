"use client";

import Link from "next/link";
import { useState } from "react";

import {
  TemplatePrice,
  useSaleOn,
} from "@/components/templates/template-price";
import { TemplateScreenshot } from "@/components/templates/template-screenshot";
import {
  type OrderPrice,
  picksCheckoutUrl,
  priceOrder,
  TEMPLATE_PACK_PRICE,
  TEMPLATE_PACK_SIZE,
} from "@/lib/template-pack";
import type { PickerItem } from "@/lib/template-plans";
import { formatPrice } from "@/lib/template-sale";
import { cn } from "@/lib/utils";

const LIST = new Intl.ListFormat("en-US");

const KINDS = [
  { value: "all", label: "All" },
  { value: "websites", label: "Websites" },
  { value: "dashboards", label: "Dashboards" },
] as const;

type Kind = (typeof KINDS)[number]["value"];

const focusClassName =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const buttonClassName = cn(
  "inline-flex h-11 cursor-pointer items-center justify-center rounded-[10px] px-4 text-center font-medium text-sm transition-colors",
  focusClassName,
);
const quietClassName =
  "border border-border bg-background text-foreground hover:bg-muted";
const callClassName =
  "bg-(--cta) text-(--cta-foreground) hover:bg-(--cta-hover)";

function PickerCard({
  item,
  added,
  onToggle,
}: {
  item: PickerItem;
  added: boolean;
  onToggle: () => void;
}) {
  return (
    <li
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border bg-(--surface) transition-colors",
        added ? "border-foreground ring-1 ring-foreground" : "border-border",
      )}
    >
      <div className="overflow-hidden border-border border-b">
        <TemplateScreenshot
          alt={`The first screen of ${item.name}`}
          image={item.image}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-medium tracking-[-0.02em]">{item.name}</h3>
          <TemplatePrice
            className="font-medium"
            price={item.price}
            sale={item.sale}
          />
        </div>
        <p className="text-[15px] text-body leading-[1.45]">{item.line}</p>
        <p className="text-muted-foreground text-sm">
          {item.parts}
          {item.care ? ", 2 months of maintenance" : ""}
        </p>
        <div className="mt-auto flex gap-2 pt-3">
          <button
            aria-label={`${added ? "Remove" : "Add"} ${item.name}`}
            aria-pressed={added}
            className={cn(
              buttonClassName,
              "flex-1",
              added
                ? "bg-foreground text-background hover:bg-foreground/85"
                : quietClassName,
            )}
            onClick={onToggle}
            type="button"
          >
            {added ? "Added" : "Add"}
          </button>
          <Link
            aria-label={`View ${item.name}`}
            className={cn(buttonClassName, quietClassName, "flex-1")}
            href={`/templates/${item.slug}`}
          >
            View
          </Link>
        </div>
      </div>
    </li>
  );
}

/** What the total means, in a sentence. */
function orderNote(picks: PickerItem[], order: OrderPrice) {
  const pack = formatPrice(TEMPLATE_PACK_PRICE);
  const missing = TEMPLATE_PACK_SIZE - picks.length;
  if (picks.length === 0) {
    return "Add a template to see your price.";
  }
  if (missing > 0) {
    return `Add ${missing === 1 ? "one" : "two"} more and get all three for ${pack}.`;
  }
  if (order.pack.length === 0) {
    return `One by one is cheaper here. Take the pack for ${formatPrice(priceOrder(picks, { takePack: true }).total)} if you want the free year too.`;
  }
  const rest = picks.filter((pick) => order.singles.includes(pick.slug));
  const names = LIST.format(rest.map((pick) => pick.name));
  const restNote =
    rest.length > 0
      ? ` ${names} ${rest.length > 1 ? "are" : "is"} on top, at ${rest.length > 1 ? "their" : "its"} own price.`
      : "";
  return `You save ${formatPrice(order.full - order.total)}, and every new template on this page is free for 1 year.${restNote}`;
}

function buyLabel(count: number, total: number) {
  const price = formatPrice(total);
  if (count === 1) {
    return `Buy for ${price}`;
  }
  return `Buy ${count === 2 ? "both" : count} for ${price}`;
}

/** The running total, held at the bottom of the screen while picking. */
function OrderBar({ added }: { added: PickerItem[] }) {
  const on = useSaleOn();
  const picks = added.map((item) => ({
    ...item,
    price: (on ? item.sale : undefined) ?? item.price,
  }));
  const order = priceOrder(picks);
  const regular = added.reduce((total, item) => total + item.price, 0);
  const slugs = picks.map((pick) => pick.slug);
  const canUpgrade =
    picks.length >= TEMPLATE_PACK_SIZE && order.pack.length === 0;

  return (
    <div className="sticky bottom-3 z-10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-foreground/25 bg-background p-4 shadow-lg md:px-6">
      <output className="block min-w-0 basis-full md:flex-1 md:basis-0">
        <span className="block font-medium leading-snug">
          {orderNote(picks, order)}
        </span>
        <span className="mt-1 hidden text-muted-foreground text-sm md:block">
          {LIST.format(picks.map((pick) => pick.name))}
        </span>
      </output>
      {picks.length > 0 ? (
        <>
          <p className="flex flex-1 items-baseline gap-2 md:flex-none">
            {order.total < regular ? (
              <s className="text-muted-foreground">
                <span className="sr-only">Regular price: </span>
                {formatPrice(regular)}
              </s>
            ) : null}
            <span className="font-light font-sentient text-[34px] leading-none tracking-[-0.05em]">
              {formatPrice(order.total)}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              className={cn(buttonClassName, callClassName)}
              href={picksCheckoutUrl(slugs)}
            >
              {buyLabel(picks.length, order.total)}
            </a>
            {canUpgrade ? (
              <a
                className={cn(buttonClassName, quietClassName)}
                href={picksCheckoutUrl(slugs, true)}
              >
                Take the pack
              </a>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}

/** Every website and dashboard, to pick one, three, or more, with the price as you go. */
export function TemplatePicker({ items }: { items: PickerItem[] }) {
  const [kind, setKind] = useState<Kind>("all");
  const [added, setAdded] = useState<string[]>([]);
  const shown = items.filter(
    (item) => kind === "all" || item.dashboard === (kind === "dashboards"),
  );
  const picks = added.flatMap(
    (slug) => items.find((item) => item.slug === slug) ?? [],
  );

  function toggle(slug: string) {
    setAdded((current) =>
      current.includes(slug)
        ? current.filter((entry) => entry !== slug)
        : [...current, slug],
    );
  }

  return (
    <div>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Show</legend>
        {KINDS.map((option) => (
          <button
            aria-pressed={kind === option.value}
            className={cn(
              buttonClassName,
              kind === option.value
                ? "bg-foreground text-background"
                : quietClassName,
            )}
            key={option.value}
            onClick={() => setKind(option.value)}
            type="button"
          >
            {option.value === "all"
              ? `${option.label} ${items.length}`
              : option.label}
          </button>
        ))}
      </fieldset>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <PickerCard
            added={added.includes(item.slug)}
            item={item}
            key={item.slug}
            onToggle={() => toggle(item.slug)}
          />
        ))}
      </ul>
      <OrderBar added={picks} />
    </div>
  );
}
