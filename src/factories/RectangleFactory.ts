import { Point } from '../entities/Point.ts';
import { Rectangle } from '../entities/Rectangle.ts';

export class RectangleFactory {
  static create(id: string, points: [Point, Point, Point, Point]): Rectangle {
    return new Rectangle(id, points);
  }
}