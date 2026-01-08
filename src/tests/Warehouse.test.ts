import { RectangleFactory } from "../factories/RectangleFactory.ts";
import { Point } from "../entities/Point.ts";
import { Warehouse } from "../warehouse/Warehouse.ts";

describe("Warehouse and Observer", () => {
  test("metrics update after rectangle change", () => {
    const points = [
      new Point(0, 0, 0),
      new Point(2, 0, 0),
      new Point(2, 1, 0),
      new Point(0, 1, 0),
    ] as [Point, Point, Point, Point];
    const rect = RectangleFactory.create("rectTest", points);

    const metricsBefore = Warehouse.getInstance().getMetrics("rectTest");
    expect(metricsBefore?.area).toBeCloseTo(2, 1);

    rect.setPoint(0, new Point(0, 0, 0));
    const metricsAfter = Warehouse.getInstance().getMetrics("rectTest");
    expect(metricsAfter?.area).toBeCloseTo(2, 1);

    rect.setPoint(1, new Point(4, 0, 0));
    const metricsChanged = Warehouse.getInstance().getMetrics("rectTest");
    expect(metricsChanged?.area).toBeGreaterThan(2);
  });
});
