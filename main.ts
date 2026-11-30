// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe to /output/entry.txt (1-1000 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe = [
  "Golden Pillow Donuts — 1 kg high-protein flour",
  "",
  "DOUGH",
  "1000 g high-protein flour; 12 g instant yeast; 100 g sugar; 18 g salt; 3 eggs; 450 ml milk (38°C); 80 g butter. Liquid 600 g = 60% hydration.",
  "",
  "METHOD",
  "1. Whisk flour, yeast, sugar, salt. Add eggs and milk; mix to a shaggy dough; rest 15 min.",
  "2. Knead 10 min until smooth; work in butter 3 min more, to windowpane.",
  "3. First rise: cover, 26–28°C, 60–90 min, until doubled.",
  "4. Roll 1.5 cm thick; cut 8 cm rings. Rise 30–40 min until puffy — poke test: dent springs back slow.",
  "5. Fry 175–180°C, 60–90 sec a side, till golden. Drain on a rack 2 min.",
  "",
  "TOPPINGS",
  "A. Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm donuts.",
  "B. Cinnamon sugar: 100 g sugar + 2 tsp cinnamon; toss hot donuts.",
  "",
  "TIPS",
  "1. Keep oil at 175–180°C: cooler soaks in grease, hotter browns raw middles.",
  "2. Never over-proof: puffy, not collapsed — over-risen rings deflate in the oil.",
  "3. Cool on a rack, glaze while warm: trapped steam makes soggy bottoms.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
console.log(`Wrote ${outPath} (${recipe.length} chars)`);
