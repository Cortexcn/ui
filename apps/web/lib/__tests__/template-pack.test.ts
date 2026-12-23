import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  parseItems,
  picksCheckoutUrl,
  priceOrder,
  TEMPLATE_PACK_PRICE,
} from "../template-pack";

const PRICES: Record<string, number> = {
  windowseat: 249,
  counterfoil: 239,
  switchgrass: 259,
  makegood: 199,
  pennyweight: 279,
  quire: 129,
  ringwise: 129,
  people: 129,
  trading: 149,
};
const picks = (...slugs: string[]) =>
  slugs.map((slug) => ({ slug, price: PRICES[slug] ?? 0 }));

describe("priceOrder", () => {
  it("charges one or two at their own price", () => {
    assert.equal(priceOrder(picks("windowseat")).total, 249);
    const two = priceOrder(picks("windowseat", "counterfoil"));
    assert.deepEqual([two.total, two.pack.length], [488, 0]);
    // Two can never be a pack, even when asked for.
    const asked = priceOrder(picks("windowseat", "counterfoil"), {
      takePack: true,
    });
    assert.equal(asked.pack.length, 0);
  });

  it("charges the pack's price for three that cost more", () => {
    const three = priceOrder(picks("windowseat", "counterfoil", "switchgrass"));
    assert.deepEqual([three.full, three.total], [747, TEMPLATE_PACK_PRICE]);
    assert.deepEqual(three.pack, ["switchgrass", "windowseat", "counterfoil"]);
  });

  it("puts the three dearest in the pack and the rest at full price", () => {
    const five = priceOrder(
      picks(
        "makegood",
        "windowseat",
        "counterfoil",
        "switchgrass",
        "pennyweight",
      ),
    );
    assert.deepEqual(five.pack, ["pennyweight", "switchgrass", "windowseat"]);
    assert.deepEqual(five.singles, ["counterfoil", "makegood"]);
    assert.deepEqual([five.full, five.total], [1225, 937]);
  });

  it("leaves three cheap ones at their own price unless the pack is asked for", () => {
    const cheap = picks("quire", "ringwise", "people");
    assert.deepEqual(priceOrder(cheap).pack, []);
    assert.equal(priceOrder(cheap).total, 387);
    assert.equal(priceOrder(cheap, { takePack: true }).total, 499);
    const four = priceOrder([...cheap, ...picks("trading")], {
      takePack: true,
    });
    assert.equal(four.total, 628);
  });

  it("charges full price to someone who has had their pack", () => {
    const again = priceOrder(
      picks("windowseat", "counterfoil", "switchgrass"),
      { packAllowed: false, takePack: true },
    );
    assert.deepEqual([again.pack, again.total], [[], 747]);
  });
});

describe("the order in a checkout link", () => {
  it("survives the trip there and back", () => {
    const url = new URL(
      picksCheckoutUrl(["windowseat", "quire"], true),
      "https://x.dev",
    );
    assert.deepEqual(parseItems(url.searchParams.get("items")), [
      "windowseat",
      "quire",
    ]);
    assert.equal(url.searchParams.get("pack"), "1");
  });

  it("drops repeats and blanks", () => {
    assert.deepEqual(parseItems("a,,b,a"), ["a", "b"]);
    assert.deepEqual(parseItems(null), []);
  });
});
