import { Point } from './Point.ts';

export class Rectangle {
  public readonly id: string;
  public readonly points: [Point, Point, Point, Point];

  constructor(
    id: string,
    points: [Point, Point, Point, Point],
  ) {
    this.id = id;
    this.points = points;
  }
}