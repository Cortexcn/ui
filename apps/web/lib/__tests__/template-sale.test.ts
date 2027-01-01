import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { priceOrder } from "../template-pack";
import {
  formatPrice,
  isSaleOn,
  priceAt,
  SALE,
  saleCode,
  salePercent,
  salePrice,
} from "../template-sale";

const during = SALE.endsAt - 1;
const after = SALE.endsAt;
const treadle = { slug: "treadle", price: 229 };
const cribwork = { slug: "cribwork", price: 200 };

describe("the New Year sale", () => {
  it("takes 30% off, to the cent Dodo charges", () => {
    assert.equal(salePrice({ slug: "sluicebase", price: 299 }), 209.3);
    assert.equal(salePrice({ slug: "quire", price: 129 }), 90.3);
    assert.equal(salePrice(treadle), 160.3);
  });

  it("leaves the three $200 templates and the free one alone", () => {
    assert.equal(salePrice(cribwork), undefined);
    assert.equal(salePrice({ slug: "portfolio", price: 0 }), undefined);
    assert.equal(priceAt(cribwork, during), 200);
    assert.equal(saleCode(["cribwork"], during), undefined);
  });

  it("ends by itself", () => {
    assert.equal(isSaleOn(during), true);
    assert.equal(isSaleOn(after), false);
    assert.equal(priceAt(treadle, during), 160.3);
    assert.equal(priceAt(treadle, after), 229);
    assert.equal(saleCode(["treadle"], during), SALE.code);
    assert.equal(saleCode(["treadle"], after), undefined);
    assert.equal(saleCode([], during), undefined);
  });

  it("uses the 3-pack only when it beats the sale prices", () => {
    const picks = ["a", "b", "c"].map((slug) => ({
      slug,
      price: priceAt({ slug, price: 229 }, during),
    }));
    const order = priceOrder(picks);
    assert.deepEqual(order.pack, []);
    assert.equal(order.total.toFixed(2), "480.90");
  });

  it("gives each page section its own price and code", () => {
    for (const name of ["follow", "keyring", "bento", "blueprint"]) {
      const section = { slug: `${name}-section`, price: 88 };
      assert.equal(priceAt(section, during), 79);
      assert.equal(priceAt(section, after), 88);
      assert.equal(saleCode([section.slug], during), "SECTIONS79");
      assert.equal(saleCode([section.slug], after), undefined);
    }
    assert.equal(salePercent(88, 79), 10);
    assert.equal(salePercent(299, 209.3), 30);
  });

  it("writes cents only when there are any", () => {
    assert.equal(formatPrice(209.3), "$209.30");
    assert.equal(formatPrice(299), "$299");
  });
});
