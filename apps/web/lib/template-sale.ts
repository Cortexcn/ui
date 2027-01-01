/*
 * The New Year sale on websites and dashboards. Dodo takes the money off with
 * a discount code, which the Buy links carry, so the price shown here and the
 * price charged come from the same rate. Plain data with no imports, so the
 * browser, the pages, and the unit tests can all read it.
 *
 * A new sale needs its code in Dodo first, in test and in live mode, limited
 * to the products it covers. Let the code there end a little after `endsAt`.
 */
export const SALE = {
  name: "New Year sale",
  percent: 30,
  code: "NEWYEAR30",
  /** The last day, in words and as a date. */
  lastDay: "January 31",
  lastDate: "2027-01-31",
  /** The end of that day on the US west coast. */
  endsAt: Date.parse("2027-02-01T08:00:00Z"),
} as const;

/**
 * The page sections, sold one by one at $79 instead of $88, with a discount
 * code of their own in Dodo. It ends on the same day as the sale.
 */
const SECTION_OFFER = { price: 79, code: "SECTIONS79" };
const OWN_OFFERS: Record<string, { price: number; code: string }> = {
  "follow-section": SECTION_OFFER,
  "keyring-section": SECTION_OFFER,
  "bento-section": SECTION_OFFER,
  "blueprint-section": SECTION_OFFER,
};

/** Already at their lowest price, so the sale leaves them alone. */
const NOT_ON_SALE = ["cribwork", "crewline", "ballast"];

export function isSaleOn(now = Date.now()) {
  return now < SALE.endsAt;
}

/** What a template costs during the sale, or nothing when it has no discount. */
export function salePrice({ slug, price }: { slug: string; price: number }) {
  if (price === 0 || NOT_ON_SALE.includes(slug)) {
    return undefined;
  }
  return (
    OWN_OFFERS[slug]?.price ?? Math.round(price * (100 - SALE.percent)) / 100
  );
}

/** "30" for what the sale takes off a price, in whole percent. */
export function salePercent(price: number, sale: number) {
  return Math.round((1 - sale / price) * 100);
}

/** What a template costs at a moment: on sale or not. */
export function priceAt(
  template: { slug: string; price: number },
  now = Date.now(),
) {
  return (isSaleOn(now) ? salePrice(template) : undefined) ?? template.price;
}

/** The discount code for an order with these slugs in it, if one applies. */
export function saleCode(slugs: string[], now = Date.now()) {
  const [only, ...others] = slugs;
  const own = only && others.length === 0 ? OWN_OFFERS[only] : undefined;
  if (own) {
    return isSaleOn(now) ? own.code : undefined;
  }
  const applies =
    isSaleOn(now) &&
    slugs.some((slug) => salePrice({ slug, price: 1 }) !== undefined);
  return applies ? SALE.code : undefined;
}

const ZERO_CENTS = /\.00$/;
const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** "$209.30", and "$299" for a whole amount. */
export function formatPrice(amount: number) {
  return USD.format(amount).replace(ZERO_CENTS, "");
}
