import { Point } from './Point.ts';

export class Pyramid {
  public readonly id: string;
  public readonly basePoints: [Point, Point, Point, Point]; 
  public readonly apex: Point; 

  constructor(
    id: string,
    basePoints: [Point, Point, Point, Point],
    apex: Point,
  ) {
    this.id = id;
    this.basePoints = basePoints;
    this.apex = apex;
  }
}