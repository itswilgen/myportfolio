import { describe, expect, it } from "vitest";
import { COVER_ANGLE, coverPlacement, dragSteps, firstInTheMiddle, middleOf } from "./coverflow";

describe("coverflow math", () => {
  it("keeps the center cover flat and turns the side covers 58 degrees toward it", () => {
    expect(COVER_ANGLE).toBe(58);
    expect(coverPlacement(0)).toMatchObject({ angle: 0, x: 0, shade: 0 });
    expect(coverPlacement(-1).angle).toBe(58);
    expect(coverPlacement(1).angle).toBe(-58);
    expect(coverPlacement(3).angle).toBe(-58);
  });

  it("puts nearer covers on top and further covers further out", () => {
    expect(coverPlacement(0).zIndex).toBeGreaterThan(coverPlacement(1).zIndex);
    expect(coverPlacement(1).zIndex).toBeGreaterThan(coverPlacement(-2).zIndex);
    expect(coverPlacement(2).x).toBeGreaterThan(coverPlacement(1).x);
    expect(coverPlacement(-2).x).toBeLessThan(coverPlacement(-1).x);
  });

  it("puts the first project in the middle, with the next ones beside it", () => {
    expect(firstInTheMiddle([1, 2, 3, 4, 5, 6, 7])).toEqual([7, 5, 3, 1, 2, 4, 6]);
    for (const count of [1, 2, 3, 6, 7]) {
      const list = firstInTheMiddle(Array.from({ length: count }, (_, i) => i));
      expect(list[middleOf(count)]).toBe(0);
    }
    expect(firstInTheMiddle([])).toEqual([]);
  });

  it("moves with a swipe, but not with a tap", () => {
    expect(dragSteps(-10, 200)).toBe(0);
    expect(dragSteps(-60, 200)).toBe(1);
    expect(dragSteps(60, 200)).toBe(-1);
    expect(dragSteps(-420, 200)).toBe(2);
  });
});
