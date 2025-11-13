import { Point } from "../entities/Point.ts";
import { Pyramid } from "../entities/Pyramid.ts";
import { PyramidValidator } from "../validators/PyramidValidator.ts";

describe("PyramidValidator", () => {
  test("basePointsAreUnique returns false for duplicate points", () => {
    const basePoints = [
      new Point(0, 0, 0),
      new Point(0, 0, 0),
      new Point(1, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const apex = new Point(0.5, 0.5, 1);
    const pyramid = new Pyramid("bad", basePoints, apex);
    expect(PyramidValidator.basePointsAreUnique(pyramid)).toBe(false);
  });

  test("apexNotInBase returns false if apex is in base", () => {
    const basePoints = [
      new Point(0, 0, 0),
      new Point(1, 0, 0),
      new Point(1, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const apex = new Point(0, 0, 0);
    const pyramid = new Pyramid("bad", basePoints, apex);
    expect(PyramidValidator.apexNotInBase(pyramid)).toBe(false);
  });

  test("baseOnCoordinatePlane returns true for base on z=0", () => {
    const basePoints = [
      new Point(0, 0, 0),
      new Point(1, 0, 0),
      new Point(1, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const apex = new Point(0.5, 0.5, 1);
    const pyramid = new Pyramid("ok", basePoints, apex);
    expect(PyramidValidator.baseOnCoordinatePlane(pyramid)).toBe(true);
  });
});
