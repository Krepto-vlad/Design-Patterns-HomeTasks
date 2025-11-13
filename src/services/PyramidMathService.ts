import { Pyramid } from "../entities/Pyramid.ts";
import { Point } from "../entities/Point.ts";

function distance(a: Point, b: Point): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
}

function triangleArea(a: Point, b: Point, c: Point): number {
  const ab = distance(a, b);
  const bc = distance(b, c);
  const ca = distance(c, a);
  const s = (ab + bc + ca) / 2;
  return Math.sqrt(s * (s - ab) * (s - bc) * (s - ca));
}

export class PyramidMathService {
  static baseArea(pyramid: Pyramid): number {
    const [a, b, c, d] = pyramid.basePoints;
    return triangleArea(a, b, c) + triangleArea(a, c, d);
  }

  static surfaceArea(pyramid: Pyramid): number {
    const { basePoints, apex } = pyramid;
    let sideArea = 0;
    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4;
      sideArea += triangleArea(basePoints[i], basePoints[next], apex);
    }
    return this.baseArea(pyramid) + sideArea;
  }

  static volume(pyramid: Pyramid): number {
    const [a, b, c] = pyramid.basePoints;
    const v1 = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
    const v2 = { x: c.x - a.x, y: c.y - a.y, z: c.z - a.z };
    const normal = {
      x: v1.y * v2.z - v1.z * v2.y,
      y: v1.z * v2.x - v1.x * v2.z,
      z: v1.x * v2.y - v1.y * v2.x,
    };
    const D = -(normal.x * a.x + normal.y * a.y + normal.z * a.z);
    const { x, y, z } = pyramid.apex;
    const h =
      Math.abs(normal.x * x + normal.y * y + normal.z * z + D) /
      Math.sqrt(normal.x ** 2 + normal.y ** 2 + normal.z ** 2);

    return (1 / 3) * this.baseArea(pyramid) * h;
  }
}
