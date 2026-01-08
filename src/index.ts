import { readPyramidsFromFile } from "./utils/readPyramidsFromFile.ts";
import { readRectanglesFromFile } from "./utils/readRectanglesFromFile.ts";
import { FigureRepository } from "./repository/FigureRepository.ts";
import {
  IdComparator,
  FirstPointXComparator,
  FirstPointYComparator,
} from "./comparator/FigureComparator.ts";
import { Warehouse } from "./warehouse/Warehouse.ts";
import { Point } from "./entities/Point.ts";

async function main() {
  const repo = new FigureRepository();

  const pyramids = await readPyramidsFromFile("./data/pyramids.txt");
  pyramids.forEach((pyramid) => {
    repo.add(pyramid);
  });

  const rectangles = await readRectanglesFromFile("./data/rectangles.txt");
  rectangles.forEach((rect) => {
    repo.add(rect);
  });

  const inFirstQuadrant = repo.findInFirstQuadrant();
  console.log(
    "Figures in first quadrant:",
    inFirstQuadrant.map((f) => f.id)
  );

  const areaRange = repo.findBySurfaceAreaRange(1, 5);
  console.log(
    "Figures with area in [1,5]:",
    areaRange.map((f) => f.id)
  );

  const byDistance = repo.findByDistanceFromOrigin(0, 2);
  console.log(
    "Figures with first point distance in [0,2]:",
    byDistance.map((f) => f.id)
  );

  const sortedById = repo.sort(new IdComparator());
  console.log(
    "Figures sorted by ID:",
    sortedById.map((f) => f.id)
  );

  const sortedByX = repo.sort(new FirstPointXComparator());
  console.log(
    "Figures sorted by first point X:",
    sortedByX.map((f) => f.id)
  );

  const sortedByY = repo.sort(new FirstPointYComparator());
  console.log(
    "Figures sorted by first point Y:",
    sortedByY.map((f) => f.id)
  );

  console.log("Warehouse metrics:");
  Warehouse.getInstance()
    .getAllMetrics()
    .forEach(([id, metrics]) => {
      console.log(`Figure ${id}:`, metrics);
    });

  if (rectangles.length > 0) {
    rectangles[0].setPoint(0, new Point(10, 10, 0));
    console.log("After change, warehouse metrics:");
    Warehouse.getInstance()
      .getAllMetrics()
      .forEach(([id, metrics]) => {
        console.log(`Figure ${id}:`, metrics);
      });
  }
}

main();
