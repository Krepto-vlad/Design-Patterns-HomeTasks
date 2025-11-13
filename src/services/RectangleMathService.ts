import { Rectangle } from '../entities/Rectangle.ts';

export class RectangleMathService {
  static area(rect: Rectangle): number {
    const pts = rect.points;
    return 0.5 * Math.abs(
      pts[0].x * pts[1].y + pts[1].x * pts[2].y + pts[2].x * pts[3].y + pts[3].x * pts[0].y
      - pts[1].x * pts[0].y - pts[2].x * pts[1].y - pts[3].x * pts[2].y - pts[0].x * pts[3].y
    );
  }

  static perimeter(rect: Rectangle): number {
    const pts = rect.points;
    let p = 0;
    for (let i = 0; i < 4; i++) {
      p += Math.hypot(
       
 pts[i].x - pts[(i + 1) % 4].x,
        pts[i].y - pts[(i + 1) % 4].y
      );
    }
    return p;
  }
}