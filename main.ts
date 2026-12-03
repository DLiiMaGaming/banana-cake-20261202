// One Pound, One Perfect Banana Cake — make.fun bounty entry.
// v2 (3 Dec 2026): the final iteration of this entry. Round 1 left
// the first version mid-field, so the weakest judged criterion got
// one focused upgrade: the deliciousness line now pictures crumb,
// crust, aroma and banana flavour in concrete terms instead of
// listing adjectives. Nothing else in the recipe moved, and the
// text still fits the 1000-character gate.
// Writes one complete classic banana cake recipe to /output/entry.txt.
// The recipe is built on one pound each of flour, butter, sugar, eggs
// and very ripe bananas, with amounts in pounds and grams, mixing and
// baking steps with times and temperatures, two variation ideas and
// three fail-proof tips — 997 UTF-8 characters, inside the 1-1000 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "1 lb (454 g) each: flour, soft butter, sugar, eggs (9), very ripe bananas (4).",
  "Heat oven 175°C/350°F, middle rack; grease, line a 9x5 in loaf tin.",
  "Beat butter and sugar 4 min until pale and fluffy. Add eggs one at a time, then mashed banana and 1 tsp vanilla. Fold in flour, 1 tsp baking soda, pinch of salt, just combined.",
  "Bake 60-70 min until deep golden; skewer comes out clean. Cool 15 min in tin, then on rack.",
  "Moist, buttery crumb that melts on the tongue; crackled caramel-gold crust; ripe-banana aroma fills the kitchen; honeyed banana in every bite.",
  "VARIATIONS: 1) Chocolate swirl: swap 60 g flour for cocoa, fold in 100 g dark-chocolate chunks. 2) Spiced walnut crumble: 1 tsp cinnamon, 80 g toasted walnuts, top with sugar crumbs.",
  "TIPS: 1) Stop the moment flour disappears: overmixing makes a tough, dry crumb. 2) Room-temp eggs and butter; don't open oven for 30 min, so it rises in one even dome. 3) Use near-black bananas: under-ripe fruit tastes flat; darker skin, stronger flavour.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
