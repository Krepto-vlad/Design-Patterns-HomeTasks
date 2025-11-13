import { Pyramid } from "../entities/Pyramid.ts";

export class PyramidValidator {
  static basePointsAreUnique(pyramid: Pyramid): boolean {
    const points = pyramid.basePoints;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (
          points[i].x === points[j].x &&
          points[i].y === points[j].y &&
          points[i].z === points[j].z
        ) {
          return false;
        }
      }
    }
    return true;
  }

  static apexNotInBase(pyramid: Pyramid): boolean {
    return !pyramid.basePoints.some(
      (p) =>
        p.x === pyramid.apex.x &&
        p.y === pyramid.apex.y &&
        p.z === pyramid.apex.z
    );
  }

  static baseOnCoordinatePlane(pyramid: Pyramid): boolean {
    const { basePoints } = pyramid;
    const allX = basePoints.every((p) => p.x === basePoints[0].x);
    const allY = basePoints.every((p) => p.y === basePoints[0].y);
    const allZ = basePoints.every((p) => p.z === basePoints[0].z);
    return allX || allY || allZ;
  }
}
