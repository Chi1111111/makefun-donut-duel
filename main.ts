// A beginner-friendly glazed donut recipe, written out in full.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Fluffy Vanilla-Glazed Donuts (makes 12)

Dough:
- 500 g plain flour, plus extra for dusting
- 7 g instant yeast (1 sachet)
- 60 g caster sugar
- 5 g fine salt
- 250 ml warm milk (about 38°C, warm not hot)
- 2 eggs, room temperature
- 60 g unsalted butter, softened
- 1 tsp vanilla extract
- 1 litre neutral oil (canola or sunflower), for frying

Glaze:
- 250 g icing sugar, sifted
- 60 ml milk
- 1 tsp vanilla extract
- Pinch of salt

Method:
1. Whisk flour, yeast, sugar and salt in a large bowl. Add warm milk, eggs and vanilla; mix to a shaggy dough, then knead 5 minutes.
2. Knead in the softened butter a little at a time, then knead 5-8 more minutes until smooth, elastic and only slightly sticky. Cover and rise in a warm spot for 1 hour, until doubled.
3. Roll on a floured bench to 1.5 cm thick. Cut 12 rounds with a 8 cm cutter and cut a 3 cm hole in each centre (a bottle cap works). Place on floured baking paper, cover, and proof 30-40 minutes until puffy.
4. Heat oil in a deep pot to 175°C (a dough scrap should sizzle and float within seconds). Fry 2-3 donuts at a time, 60-90 seconds per side, until deep golden. Drain on a wire rack. Fry the holes for 45 seconds total.
5. Whisk icing sugar, milk, vanilla and salt into a smooth, pourable glaze. While donuts are still warm, dip the top of each into the glaze, let the excess drip off, and set glaze-side up for 10 minutes to set.
6. Eat within a few hours, ideally still slightly warm. Leftovers keep 1 day in an airtight container; refresh 8 seconds in the microwave.

Beginner tips: if the dough is too sticky, add flour 1 tablespoon at a time; if the oil smokes, it is too hot — pull the pot off the heat for a minute. Do not crowd the pot, or the temperature drops and the donuts turn greasy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
