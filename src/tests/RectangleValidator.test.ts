import { Point } from "../entities/Point";
import { Rectangle } from "../entities/Rectangle";
import { RectangleValidator } from "../validators/RectangleValidator";

describe("RectangleValidator", () => {
  test("hasNoCollinearTriplets returns false for collinear points", () => {
    const points = [
      new Point(0, 0, 0),
      new Point(1, 0, 0),
      new Point(2, 0, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const rectangle = new Rectangle("bad", points);
    expect(RectangleValidator.hasNoCollinearTriplets(rectangle)).toBe(false);
  });

  test("isConvex returns true for rectangle", () => {
    const points = [
      new Point(0, 0, 0),
      new Point(2, 0, 0),
      new Point(2, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const rectangle = new Rectangle("rect", points);
    expect(RectangleValidator.isConvex(rectangle)).toBe(true);
  });

  test("isSquare returns true for square", () => {
    const points = [
      new Point(0, 0, 0),
      new Point(1, 0, 0),
      new Point(1, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const rectangle = new Rectangle("square", points);
    expect(RectangleValidator.isSquare(rectangle)).toBe(true);
  });

  test("isRhombus returns false for square", () => {
    const points = [
      new Point(0, 0, 0),
      new Point(1, 0, 0),
      new Point(1, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const rectangle = new Rectangle("square", points);
    expect(RectangleValidator.isRhombus(rectangle)).toBe(false);
  });

  test("isTrapezoid returns true for trapezoid", () => {
    const points = [
      new Point(0, 0, 0),
      new Point(2, 0, 0),
      new Point(1.5, 1, 0),
      new Point(0.5, 1, 0),
    ] as [Point, Point, Point, Point];
    const rectangle = new Rectangle("trapezoid", points);
    expect(RectangleValidator.isTrapezoid(rectangle)).toBe(true);
  });
});
