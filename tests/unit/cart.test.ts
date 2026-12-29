import { describe, expect, it } from "vitest";
import { addLine, countItems, MAX_QUANTITY, parseCart, removeLine, setQuantity } from "@/features/cart/store";

describe("cart", () => {
  it("adds a bike once and then raises its quantity", () => {
    const lines = addLine(addLine(addLine([], "aero-vector"), "trail-rift"), "aero-vector");
    expect(lines).toEqual([
      { slug: "aero-vector", quantity: 2 },
      { slug: "trail-rift", quantity: 1 },
    ]);
    expect(countItems(lines)).toBe(3);
  });

  it("keeps quantities between one and the maximum", () => {
    const lines = [{ slug: "urban-flow" as const, quantity: MAX_QUANTITY }];
    expect(addLine(lines, "urban-flow")[0]?.quantity).toBe(MAX_QUANTITY);
    expect(setQuantity(lines, "urban-flow", 0)[0]?.quantity).toBe(1);
    expect(setQuantity(lines, "urban-flow", 50)[0]?.quantity).toBe(MAX_QUANTITY);
  });

  it("removes only the requested bike and never mutates the input", () => {
    const lines = Object.freeze(addLine(addLine([], "urban-flow"), "e-line-pulse")) as ReturnType<typeof addLine>;
    expect(removeLine(lines, "urban-flow")).toEqual([{ slug: "e-line-pulse", quantity: 1 }]);
    expect(lines).toHaveLength(2);
  });
});

describe("stored cart", () => {
  it("round-trips", () => {
    const lines = [{ slug: "aero-vector", quantity: 3 }];
    expect(parseCart(JSON.stringify(lines))).toEqual(lines);
  });

  it.each([null, "", "{", "null", "42", '{"slug":"aero-vector"}'])("treats %j as empty", (raw) => {
    expect(parseCart(raw)).toEqual([]);
  });

  it("drops unknown bikes, bad quantities and duplicates", () => {
    const raw = JSON.stringify([
      { slug: "constructor", quantity: 1 },
      { slug: "aero-vector", quantity: "2" },
      { slug: "aero-vector", quantity: -1 },
      { slug: "trail-rift", quantity: 2.9, price: 10 },
      { slug: "trail-rift", quantity: 5 },
      { slug: "urban-flow", quantity: 9999 },
      null,
    ]);
    expect(parseCart(raw)).toEqual([
      { slug: "trail-rift", quantity: 2 },
      { slug: "urban-flow", quantity: MAX_QUANTITY },
    ]);
  });
});
