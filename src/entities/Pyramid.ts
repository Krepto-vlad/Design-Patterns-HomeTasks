import { Point } from "./Point.ts";
import { Warehouse } from "../warehouse/Warehouse.ts";
import type { FigureMetrics } from "../warehouse/Warehouse.ts";
import { PyramidMathService } from "../services/PyramidMathService.ts";

export class Pyramid {
  public readonly id: string;
  public basePoints: [Point, Point, Point, Point];
  public apex: Point;

  constructor(
    id: string,
    basePoints: [Point, Point, Point, Point],
    apex: Point
  ) {
    this.id = id;
    this.basePoints = basePoints;
    this.apex = apex;
  }

  notifyWarehouse(): void {
    const area = PyramidMathService.surfaceArea(this);
    const volume = PyramidMathService.volume(this);
    const metrics: FigureMetrics = { area, volume };
    Warehouse.getInstance().setMetrics(this.id, metrics);
  }

  setBasePoint(index: number, point: Point): void {
    this.basePoints[index] = point;
    this.notifyWarehouse();
  }

  setApex(point: Point): void {
    this.apex = point;
    this.notifyWarehouse();
  }
}
