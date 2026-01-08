import { Point } from "../entities/Point.ts";
import { Pyramid } from "../entities/Pyramid.ts";

export class PyramidFactory {
  static create(
    id: string,
    basePoints: [Point, Point, Point, Point],
    apex: Point
  ): Pyramid {
    const pyramid = new Pyramid(id, basePoints, apex);
    pyramid.notifyWarehouse();
    return pyramid;
  }
}
