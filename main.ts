import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The cat's verdict on the home office, one star, no appeal.
const catVerdict =
  "★☆☆☆☆ Sits in my sunbeam eight hours a day, calls it 'work.' Lap: occupied. Keyboard: warm but forbidden. Unacceptable.";

function publishReview(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, catVerdict, "utf8");
}

publishReview();
