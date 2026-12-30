import { describe, expect, it } from "vitest";
import { scoreConsistency, scoreFrequencyDrop, scoreRecency } from "./engines";

describe("the inclusive edges of the churn bands", () => {
  it("keeps day 1, day 7, day 14, and day 30 on the lower step", () => {
    expect(scoreRecency(1)).toBe(0.05);
    expect(scoreRecency(2)).toBe(0.15);
    expect(scoreRecency(7)).toBe(0.35);
    expect(scoreRecency(8)).toBe(0.6);
    expect(scoreRecency(14)).toBe(0.6);
    expect(scoreRecency(15)).toBe(0.8);
    expect(scoreRecency(30)).toBe(0.8);
    expect(scoreRecency(31)).toBe(0.95);
    expect(scoreFrequencyDrop(2, 2)).toBe(0.1);
    expect(scoreFrequencyDrop(1, 2)).toBe(0.35);
    expect(scoreConsistency(12)).toBe(0.1);
    expect(scoreConsistency(11)).toBe(0.3);
  });
});
