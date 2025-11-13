import fs from "fs/promises";
import { Point } from "../entities/Point.ts";
import { PyramidFactory } from "../factories/PyramidFactory.ts";
import { Pyramid } from "../entities/Pyramid.ts";
import { PyramidValidator } from "../validators/PyramidValidator.ts";
import { logger } from "../utils/logger.ts";

export async function readPyramidsFromFile(
  filePath: string
): Promise<Pyramid[]> {
  const lines = (await fs.readFile(filePath, "utf-8")).split("\n");
  const pyramids: Pyramid[] = [];

  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    if (parts.length !== 16) {
      logger.warn(`Invalid string (not 16 elements): "${line}"`);
      continue;
    }
    const [id, ...coords] = parts;
    const nums = coords.map(Number);
    if (nums.some(Number.isNaN)) {
      logger.warn(`Incorrect coordinates in the line: "${line}"`);
      continue;
    }
    const basePoints: [Point, Point, Point, Point] = [
      new Point(nums[0], nums[1], nums[2]),
      new Point(nums[3], nums[4], nums[5]),
      new Point(nums[6], nums[7], nums[8]),
      new Point(nums[9], nums[10], nums[11]),
    ];
    const apex = new Point(nums[12], nums[13], nums[14]);
    try {
      const pyramid = PyramidFactory.create(id, basePoints, apex);

      if (
        !PyramidValidator.basePointsAreUnique(pyramid) ||
        !PyramidValidator.apexNotInBase(pyramid)
      ) {
        logger.warn(`Pyramid "${id}" failed validation: "${line}"`);
        continue;
      }

      pyramids.push(pyramid);
      logger.info(`Pyramid "${id}" successfully added`);
    } catch (e) {
      logger.error(`Error creating pyramid "${id}": ${e}`);
      continue;
    }
  }
  return pyramids;
}
