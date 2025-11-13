import { Rectangle } from "../entities/Rectangle.ts";
import { Point } from "../entities/Point.ts";

function areCollinear(a: Point, b: Point, c: Point): boolean {
  const ab = { x: b.x - a.x, y: b.y - a.y };
  const ac = { x: c.x - a.x, y: c.y - a.y };
  return ab.x * ac.y - ab.y * ac.x === 0;
}

export class RectangleValidator {
  static hasNoCollinearTriplets(rect: Rectangle): boolean {
    const pts = rect.points;
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 4];
      const c = pts[(i + 2) % 4];
      if (areCollinear(a, b, c)) return false;
    }
    return true;
  }

  static isConvex(rect: Rectangle): boolean {
    const pts = rect.points;
    let sign = 0;
    for (let i = 0; i < 4; i++) {
      const dx1 = pts[(i + 1) % 4].x - pts[i].x;
      const dy1 = pts[(i + 1) % 4].y - pts[i].y;
      const dx2 = pts[(i + 2) % 4].x - pts[(i + 1) % 4].x;
      const dy2 = pts[(i + 2) % 4].y - pts[(i + 1) % 4].y;
      const zcross = dx1 * dy2 - dy1 * dx2;
      if (i === 0) sign = Math.sign(zcross);
      else if (Math.sign(zcross) !== sign) return false;
    }
    return true;
  }

  static isSquare(rect: Rectangle): boolean {
    const pts = rect.points;
    const dists: number[] = [];
    for (let i = 0; i < 4; i++) {
      dists.push(
        Math.hypot(pts[i].x - pts[(i + 1) % 4].x, pts[i].y - pts[(i + 1) % 4].y)
      );
    }
    const allEqual = dists.every((d) => Math.abs(d - dists[0]) < 1e-6);

    return allEqual && RectangleValidator.isRectangle(rect);
  }

  static isRectangle(rect: Rectangle): boolean {
    const pts = rect.points;
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 4];
      const c = pts[(i + 2) % 4];
      const ab = { x: b.x - a.x, y: b.y - a.y };
      const bc = { x: c.x - b.x, y: c.y - b.y };
      const dot = ab.x * bc.x + ab.y * bc.y;
      if (Math.abs(dot) > 1e-6) return false;
    }
    return true;
  }

  static isRhombus(rect: Rectangle): boolean {
    const pts = rect.points;
    const dists: number[] = [];
    for (let i = 0; i < 4; i++) {
      dists.push(
        Math.hypot(pts[i].x - pts[(i + 1) % 4].x, pts[i].y - pts[(i + 1) % 4].y)
      );
    }
    const allEqual = dists.every((d) => Math.abs(d - dists[0]) < 1e-6);

    return allEqual && !RectangleValidator.isRectangle(rect);
  }

  static isTrapezoid(rect: Rectangle): boolean {
    const pts = rect.points;
    function slope(a: Point, b: Point): number {
      if (b.x - a.x === 0) return Infinity;
      return (b.y - a.y) / (b.x - a.x);
    }
    const s1 = slope(pts[0], pts[1]);
    const s2 = slope(pts[2], pts[3]);
    const s3 = slope(pts[1], pts[2]);
    const s4 = slope(pts[3], pts[0]);
    return Math.abs(s1 - s2) < 1e-6 || Math.abs(s3 - s4) < 1e-6;
  }
}
