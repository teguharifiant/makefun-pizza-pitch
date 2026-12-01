import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "One kilo of pizza, built like a meal that actually works for you: a thin whole-wheat crust topped with a double layer of grilled chicken breast, lean turkey pepperoni, and a blend of low-fat mozzarella and cottage cheese that melts into every slice, plus roasted peppers, mushrooms and spinach for colour and crunch. The secret is density — every gram earns its place, so a single slice carries the protein of a full gym meal while still tasting like the Friday-night pizza you crave: cheesy, smoky and satisfying. Make it once, and the scale finally agrees with your appetite.";

function isBlank(text: string): boolean {
  return text.trim().length === 0;
}

function checkLength(text: string, min: number, max: number): void {
  if (text.length < min || text.length > max) {
    throw new Error(
      `ENTRY must be ${min}-${max} characters, got ${text.length}`,
    );
  }
}

function validate(entry: string): void {
  if (isBlank(entry)) {
    throw new Error("ENTRY must not be blank or whitespace only");
  }
  checkLength(entry, 1, 600);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

validate(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`Wrote ${outPath} (${ENTRY.length} characters)`);
