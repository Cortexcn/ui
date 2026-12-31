/*
 * The sponsor wall on the components home: how many spots there are, what one
 * costs, and what may be written on it. Plain data and checks, shared by the
 * wall, its checkout, the webhook, and the tests.
 */

/** Spots on the wall. */
export const SPONSOR_SPOTS = 10;

/** In US dollars, paid once. Dodo charges its own product's price. */
export const SPONSOR_PRICE = 99;

/** How long a name stays up. */
export const SPONSOR_MONTHS = 12;

/** The wall's section on the components home. */
export const SPONSOR_SECTION_ID = "sponsors";

/** Where a name and link are paid for. */
export const SPONSOR_CHECKOUT_PATH = "/checkout/sponsor";

export const SPONSOR_NAME_MAX = 32;
export const SPONSOR_LINK_MAX = 200;

/** What one sponsor has on the wall. */
export interface Sponsor {
  name: string;
  /** A full http or https address. */
  url: string;
}

/** A name on the wall. Someone who paid us directly may have no link. */
export type WallSponsor = Pick<Sponsor, "name"> &
  Partial<Sponsor> & {
    /** What they paid, in US dollars, when the wall shows it. */
    amount?: number;
  };

const HAS_SCHEME_RE = /^[a-z][a-z\d+.-]*:/i;
const HOST_AND_PORT_RE = /^[\w.-]+:\d+(?:\/|$)/;
const WWW_RE = /^www\./;
/** Control characters, and the ones that flip or hide text. */
const UNSAFE_TEXT_RE = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;
const SPACES_RE = /\s+/g;

/** A name as the wall shows it, or null when there is nothing to show. */
export function cleanSponsorName(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }
  const name = value.replace(SPACES_RE, " ").replace(UNSAFE_TEXT_RE, "").trim();
  return name.length > 0 && name.length <= SPONSOR_NAME_MAX ? name : null;
}

/**
 * A web address someone typed, with or without its https://, or null when it
 * is not one: only http and https, on a real domain, with no sign-in in it.
 */
export function cleanSponsorUrl(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }
  const typed = value.trim();
  if (typed.length === 0 || typed.length > SPONSOR_LINK_MAX) {
    return null;
  }
  const hasScheme = HAS_SCHEME_RE.test(typed) && !HOST_AND_PORT_RE.test(typed);
  let url: URL;
  try {
    url = new URL(hasScheme ? typed : `https://${typed}`);
  } catch {
    return null;
  }
  const isWeb = url.protocol === "https:" || url.protocol === "http:";
  const isDomain = url.hostname.includes(".") && !url.hostname.endsWith(".");
  if (!(isWeb && isDomain) || url.username || url.password) {
    return null;
  }
  return url.href;
}

/** A sponsor from what was typed or paid with, or null when either is wrong. */
export function cleanSponsor(name: unknown, url: unknown): Sponsor | null {
  const cleanName = cleanSponsorName(name);
  const cleanUrl = cleanSponsorUrl(url);
  return cleanName && cleanUrl ? { name: cleanName, url: cleanUrl } : null;
}

/** "acme.com", for the small line under a name. */
export function sponsorHost(url: string) {
  try {
    return new URL(url).hostname.replace(WWW_RE, "");
  } catch {
    return "";
  }
}

/** The end of a spot bought at `purchasedAt`, the same date a year on. */
export function sponsorUntil(purchasedAt: number) {
  const end = new Date(purchasedAt);
  end.setUTCMonth(end.getUTCMonth() + SPONSOR_MONTHS);
  return end.getTime();
}
