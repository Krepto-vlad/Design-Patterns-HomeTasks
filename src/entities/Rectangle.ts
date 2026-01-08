import { Point } from "./Point.ts";
import { Warehouse } from "../warehouse/Warehouse.ts";
import type { FigureMetrics } from "../warehouse/Warehouse.ts";
import { RectangleMathService } from "../services/RectangleMathService.ts";

export class Rectangle {
  public readonly id: string;
  public readonly points: [Point, Point, Point, Point];

  constructor(id: string, points: [Point, Point, Point, Point]) {
    this.id = id;
    this.points = points;
  }

  notifyWarehouse(): void {
    const area = RectangleMathService.area(this);
    const perimeter = RectangleMathService.perimeter(this);
    const metrics: FigureMetrics = { area, perimeter };
    Warehouse.getInstance().setMetrics(this.id, metrics);
  }

  setPoint(index: number, point: Point): void {
    this.points[index] = point;
    this.notifyWarehouse();
  }
}
