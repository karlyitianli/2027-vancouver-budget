import { describe, expect, it } from "vitest";
import {
  revenueSources,
  serviceSpend2027,
  taxSteps,
  questions,
  GROUPS,
  totals,
} from "./budget";

describe("budget data integrity", () => {
  it("revenue percentages sum to 100", () => {
    const sum = revenueSources.reduce((a, r) => a + r.pct, 0);
    expect(sum).toBe(100);
  });

  it("revenue amounts sum to the $2,571M operating total (within rounding)", () => {
    // The document notes totals may not add due to rounding (p. 12).
    const sum = revenueSources.reduce((a, r) => a + r.amount, 0);
    expect(Math.abs(sum - totals.operating.amount)).toBeLessThanOrEqual(1);
  });

  it("waterfall arithmetic matches the document", () => {
    // 7.8 - 1.3 - 1.0 + 1.0 = 6.5; +2.0 = 8.5; +2.0 = 10.5
    expect(taxSteps[4].value).toBeCloseTo(
      taxSteps[0].value + taxSteps[1].value + taxSteps[2].value + taxSteps[3].value,
    );
    expect(taxSteps[6].value).toBeCloseTo(taxSteps[4].value + taxSteps[5].value);
    expect(taxSteps[8].value).toBeCloseTo(taxSteps[6].value + taxSteps[7].value);
  });

  it("every question belongs to a known group and has citations", () => {
    const groupIds = new Set<string>(GROUPS.map((g) => g.id));
    expect(questions.length).toBe(46);
    for (const q of questions) {
      expect(groupIds.has(q.group)).toBe(true);
      expect(q.cites.length).toBeGreaterThan(0);
      expect(q.title.length).toBeGreaterThan(0);
    }
  });

  it("service spend is sorted largest first", () => {
    for (let i = 1; i < serviceSpend2027.length; i++) {
      expect(serviceSpend2027[i - 1].amount).toBeGreaterThanOrEqual(
        serviceSpend2027[i].amount,
      );
    }
  });
});
