import { Pyramid } from "../entities/Pyramid.ts";
import { Rectangle } from "../entities/Rectangle.ts";
import { Point } from "../entities/Point.ts";
import { PyramidMathService } from "../services/PyramidMathService.ts";
import { RectangleMathService } from "../services/RectangleMathService.ts";
import type { Comparator } from "../comparator/FigureComparator.ts";

export type Figure = Pyramid | Rectangle;

export class FigureRepository {
  private figures: Figure[] = [];

  add(figure: Figure): void {
    this.figures.push(figure);
  }

  removeById(id: string): void {
    this.figures = this.figures.filter((f) => f.id !== id);
  }

  findById(id: string): Figure | undefined {
    return this.figures.find((f) => f.id === id);
  }

  findByName(name: string): Figure[] {
    return this.figures.filter((f) => f.id === name);
  }

  getAll(): Figure[] {
    return [...this.figures];
  }

  findInFirstQuadrant(): Figure[] {
    return this.figures.filter((f) => {
      const p: Point = "basePoints" in f ? f.basePoints[0] : f.points[0];
      return p.x > 0 && p.y > 0;
    });
  }

  findBySurfaceAreaRange(min: number, max: number): Figure[] {
    return this.figures.filter((f) => {
      let area = 0;
      if ("basePoints" in f) {
        area = PyramidMathService.surfaceArea(f as Pyramid);
      } else if ("points" in f) {
        area = RectangleMathService.area(f as Rectangle);
      }
      return area >= min && area <= max;
    });
  }

  findByDistanceFromOrigin(min: number, max: number): Figure[] {
    return this.figures.filter((f) => {
      const p: Point = "basePoints" in f ? f.basePoints[0] : f.points[0];
      const dist = Math.hypot(p.x, p.y, p.z ?? 0);
      return dist >= min && dist <= max;
    });
  }

  sort(comparator: Comparator<Figure>): Figure[] {
    return [...this.figures].sort((a, b) => comparator.compare(a, b));
  }
}
