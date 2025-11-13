import fs from "fs/promises";
import { Point } from "../entities/Point.ts";
import { RectangleFactory } from "../factories/RectangleFactory.ts";
import { Rectangle } from "../entities/Rectangle.ts";
import { RectangleValidator } from "../validators/RectangleValidator.ts";
import { logger } from "../utils/logger.ts";

export async function readRectanglesFromFile(
  filePath: string
): Promise<Rectangle[]> {
  const lines = (await fs.readFile(filePath, "utf-8")).split("\n");
  const rectangles: Rectangle[] = [];

  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    if (parts.length !== 9) {
      logger.warn(`Invalid string (not 9 elements): "${line}"`);
      continue;
    }
    const [id, ...coords] = parts;
    const nums = coords.map(Number);
    if (nums.some(Number.isNaN)) {
      logger.warn(`Invalid coordinates in line: "${line}"`);
      continue;
    }
    const points: [Point, Point, Point, Point] = [
      new Point(nums[0], nums[1], 0),
      new Point(nums[2], nums[3], 0),
      new Point(nums[4], nums[5], 0),
      new Point(nums[6], nums[7], 0),
    ];
    try {
      const rectangle = RectangleFactory.create(id, points);

      if (
        !RectangleValidator.hasNoCollinearTriplets(rectangle) ||
        !RectangleValidator.isConvex(rectangle)
      ) {
        logger.warn(`Rectangle "${id}" failed validation: "${line}"`);
        continue;
      }

      rectangles.push(rectangle);
      logger.info(`Rectangle "${id}" successfully added`);
    } catch (e) {
      logger.error(`Error creating rectangle "${id}": ${e}`);
      continue;
    }
  }
  return rectangles;
}
