import { describe, it, expect } from "vitest";
import { calculate, routeName } from "../src/calc.js";
import { percentage, formatBtc, magnitude } from "../src/format.js";

const route = { assets: ["BTC", "XRP", "ETH", "BTC"], rates: [38000, .00125, 1.01 / 47.5] };

describe("calculate", () => {
  it("gross return equals product of rates minus 1 with no fee", () => {
    const r = calculate(route, 0.01, 0);
    expect(r.grossReturn).toBeCloseTo(0.01, 10);
    expect(r.net).toBeCloseTo(r.gross, 12);
    expect(r.totalFee).toBeCloseTo(0, 12);
    expect(r.amounts).toHaveLength(4);
  });

  it("applies fee on each of the 3 steps", () => {
    const r = calculate(route, 0.01, 0.1);
    expect(r.net).toBeCloseTo(0.01 * 1.01 * 0.999 ** 3, 12);
    expect(r.profit).toBeCloseTo(r.net - 0.01, 12);
    expect(r.netReturn).toBeLessThan(r.grossReturn);
  });

  it("names a route", () => {
    expect(routeName(route)).toBe("BTC → XRP → ETH → BTC");
  });
});

describe("format", () => {
  it("formats signs and percentages", () => {
    expect(percentage(0.00697)).toBe("+0.697%");
    expect(percentage(-0.01)).toBe("−1.000%");
    expect(percentage(0)).toBe("0.000%");
  });

  it("formats BTC with 8 decimals", () => {
    expect(formatBtc(0.01)).toBe("0.01000000");
    expect(magnitude(-0.00006973)).toBe("−0.00006973");
  });
});
