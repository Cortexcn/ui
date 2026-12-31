import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  cleanSponsor,
  cleanSponsorName,
  cleanSponsorUrl,
  SPONSOR_NAME_MAX,
  sponsorHost,
  sponsorUntil,
} from "../sponsors";

describe("cleanSponsorName", () => {
  it("trims a name and keeps other alphabets", () => {
    assert.equal(cleanSponsorName("  Acme \n Tools "), "Acme Tools");
    assert.equal(cleanSponsorName("東京ラボ"), "東京ラボ");
  });

  it("drops characters that hide or flip text", () => {
    assert.equal(cleanSponsorName("Ac\u202Eme\u200B"), "Acme");
    assert.equal(cleanSponsorName("\u200B\u200B"), null);
  });

  it("turns down an empty or too long name", () => {
    assert.equal(cleanSponsorName("   "), null);
    assert.equal(cleanSponsorName(undefined), null);
    assert.equal(cleanSponsorName("x".repeat(SPONSOR_NAME_MAX + 1)), null);
  });
});

describe("cleanSponsorUrl", () => {
  it("takes an address with or without its scheme", () => {
    assert.equal(cleanSponsorUrl("acme.com"), "https://acme.com/");
    assert.equal(
      cleanSponsorUrl("http://acme.com/a?b=1"),
      "http://acme.com/a?b=1",
    );
    assert.equal(cleanSponsorUrl("acme.com:8080/x"), "https://acme.com:8080/x");
  });

  it("turns down anything that is not a public web address", () => {
    for (const value of [
      "",
      "acme",
      "localhost:3000",
      "javascript:alert(1)",
      "data:text/html,hi",
      "mailto:me@acme.com",
      "https://user:pass@acme.com",
      "https://acme.com ".repeat(20),
      null,
      42,
    ]) {
      assert.equal(cleanSponsorUrl(value), null, String(value));
    }
  });
});

describe("sponsors", () => {
  it("needs both a name and a link", () => {
    assert.equal(cleanSponsor("Acme", "nope"), null);
    assert.equal(cleanSponsor("", "acme.com"), null);
    assert.deepEqual(cleanSponsor("Acme", "acme.com"), {
      name: "Acme",
      url: "https://acme.com/",
    });
  });

  it("shows the plain domain under a name", () => {
    assert.equal(sponsorHost("https://www.acme.com/pricing"), "acme.com");
    assert.equal(sponsorHost("not a url"), "");
  });

  it("ends a spot on the same date a year on", () => {
    assert.equal(
      sponsorUntil(Date.parse("2026-12-31T10:00:00Z")),
      Date.parse("2027-12-31T10:00:00Z"),
    );
  });
});
