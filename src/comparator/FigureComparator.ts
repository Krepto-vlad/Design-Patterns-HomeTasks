import type { Figure } from "../repository/FigureRepository.ts";

export interface Comparator<T> {
  compare(a: T, b: T): number;
}

export class IdComparator implements Comparator<Figure> {
  compare(a: Figure, b: Figure): number {
    return a.id.localeCompare(b.id);
  }
}

export class FirstPointXComparator implements Comparator<Figure> {
  compare(a: Figure, b: Figure): number {
    const ax = "basePoints" in a ? a.basePoints[0].x : a.points[0].x;
    const bx = "basePoints" in b ? b.basePoints[0].x : b.points[0].x;
    return ax - bx;
  }
}

export class FirstPointYComparator implements Comparator<Figure> {
  compare(a: Figure, b: Figure): number {
    const ay = "basePoints" in a ? a.basePoints[0].y : a.points[0].y;
    const by = "basePoints" in b ? b.basePoints[0].y : b.points[0].y;
    return ay - by;
  }
}
