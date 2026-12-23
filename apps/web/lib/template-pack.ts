/*
 * How an order of several templates is priced: each at its own price, or the
 * three dearest together for one price, the 3-pack, and the rest in full. The
 * picker on /pricing and the checkout both read this, so they always agree.
 * Plain data with no imports, so the browser and the unit tests can load it.
 */

/** Any three website templates or dashboards, in US dollars, paid once. */
export const TEMPLATE_PACK_PRICE = 499;

/** How many templates one pack covers. */
export const TEMPLATE_PACK_SIZE = 3;

/** The most templates one order can hold. */
export const MAX_ORDER_SIZE = 30;

export interface PricedPick {
  slug: string;
  /** In US dollars, bought on its own. */
  price: number;
}

export interface OrderPrice {
  /** The slugs the pack covers: three of them, or none without a pack. */
  pack: string[];
  /** The slugs bought at their own price. */
  singles: string[];
  /** What everything costs one by one. */
  full: number;
  /** What the order costs. */
  total: number;
}

function sum(picks: PricedPick[]) {
  return picks.reduce((total, pick) => total + pick.price, 0);
}

/**
 * Prices an order. The pack covers the three dearest picks, whenever that is
 * cheaper, or when the buyer asks for it (`takePack`) to get its free year of
 * new templates. `packAllowed` is false for someone who already has a pack.
 */
export function priceOrder(
  picks: PricedPick[],
  {
    takePack = false,
    packAllowed = true,
  }: { takePack?: boolean; packAllowed?: boolean } = {},
): OrderPrice {
  const dearestFirst = [...picks].sort(
    (a, b) => b.price - a.price || a.slug.localeCompare(b.slug),
  );
  const three = dearestFirst.slice(0, TEMPLATE_PACK_SIZE);
  const rest = dearestFirst.slice(TEMPLATE_PACK_SIZE);
  const full = sum(picks);
  const packed =
    packAllowed &&
    three.length === TEMPLATE_PACK_SIZE &&
    (takePack || sum(three) > TEMPLATE_PACK_PRICE);

  if (!packed) {
    return {
      pack: [],
      singles: dearestFirst.map((pick) => pick.slug),
      full,
      total: full,
    };
  }
  return {
    pack: three.map((pick) => pick.slug),
    singles: rest.map((pick) => pick.slug),
    full,
    total: TEMPLATE_PACK_PRICE + sum(rest),
  };
}

/** The checkout page for several templates: /checkout/picks?items=a,b,c */
export const PICKS_CHECKOUT_PATH = "/checkout/picks";

export function picksCheckoutUrl(slugs: string[], takePack = false) {
  return `${PICKS_CHECKOUT_PATH}?items=${slugs.join(",")}${takePack ? "&pack=1" : ""}`;
}

/** The slugs in an `items` value, each once, in the order given. */
export function parseItems(value: string | null | undefined) {
  const slugs = (value ?? "").split(",").filter((slug) => slug !== "");
  return [...new Set(slugs)].slice(0, MAX_ORDER_SIZE);
}
