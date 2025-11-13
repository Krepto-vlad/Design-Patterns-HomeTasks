import { Point } from "../entities/Point";
import { Rectangle } from "../entities/Rectangle";
import { RectangleMathService } from "../services/RectangleMathService";

describe("RectangleMathService", () => {
  const points = [
    new Point(0, 0, 0),
    new Point(2, 0, 0),
    new Point(2, 1, 0),
    new Point(0, 1, 0),
  ] as [Point, Point, Point, Point];
  const rectangle = new Rectangle("rect1", points);

  test("area should be correct", () => {
    const area = RectangleMathService.area(rectangle);
    expect(area).toBeCloseTo(2, 1);
    expect(area).toBeGreaterThan(0);
  });

  test("perimeter should be correct", () => {
    const perimeter = RectangleMathService.perimeter(rectangle);
    expect(perimeter).toBeCloseTo(6, 1);
    expect(perimeter).toBeGreaterThan(0);
  });
});
