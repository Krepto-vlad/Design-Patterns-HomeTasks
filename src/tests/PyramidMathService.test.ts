import { Point } from "../entities/Point.ts";
import { Pyramid } from "../entities/Pyramid.ts";
import { PyramidMathService } from "../services/PyramidMathService.ts";

describe("PyramidMathService", () => {
  const basePoints = [
    new Point(0, 0, 0),
    new Point(1, 0, 0),
    new Point(1, 1, 0),
    new Point(0, 1, 0),
  ] as [Point, Point, Point, Point];
  const apex = new Point(0.5, 0.5, 1);
  const pyramid = new Pyramid("test", basePoints, apex);

  test("baseArea should be positive", () => {
    const area = PyramidMathService.baseArea(pyramid);
    expect(area).toBeGreaterThan(0);
    expect(area).toBeCloseTo(1, 1);
  });

  test("surfaceArea should be positive", () => {
    const area = PyramidMathService.surfaceArea(pyramid);
    expect(area).toBeGreaterThan(0);
  });

  test("volume should be positive", () => {
    const volume = PyramidMathService.volume(pyramid);
    expect(volume).toBeGreaterThan(0);
    expect(volume).toBeCloseTo(1 / 3, 1);
  });
});
