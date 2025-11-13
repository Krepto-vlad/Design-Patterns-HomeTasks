import { readPyramidsFromFile } from "./utils/readPyramidsFromFile.ts";
import { PyramidMathService } from "./services/PyramidMathService.ts";
import { readRectanglesFromFile } from "./utils/readRectanglesFromFile.ts";
import { RectangleMathService } from "./services/RectangleMathService.ts";
import { RectangleValidator } from "./validators/RectangleValidator.ts";

async function main() {
  const pyramids = await readPyramidsFromFile("./data/pyramids.txt");
  console.log("Pyramids read:", pyramids.length);

  pyramids.forEach((pyramid) => {
    const area = PyramidMathService.surfaceArea(pyramid);
    const volume = PyramidMathService.volume(pyramid);
    console.log(
      `Pyramid ${pyramid.id}: Surface Area = ${area.toFixed(
        2
      )}, Volume = ${volume.toFixed(2)}`
    );
  });

  const rectangles = await readRectanglesFromFile("./data/rectangles.txt");
  console.log("Rectangles read:", rectangles.length);

  rectangles.forEach((rect) => {
    const area = RectangleMathService.area(rect);
    const perimeter = RectangleMathService.perimeter(rect);
    const isSquare = RectangleValidator.isSquare(rect);
    const isRhombus = RectangleValidator.isRhombus(rect);
    const isTrapezoid = RectangleValidator.isTrapezoid(rect);
    console.log(
      `Rectangle ${rect.id}: Area = ${area.toFixed(
        2
      )}, Perimeter = ${perimeter.toFixed(2)}, ` +
        `Square: ${isSquare}, Rhombus: ${isRhombus}, Trapezoid: ${isTrapezoid}`
    );
  });
}

main();
