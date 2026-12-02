// One Pound, One Perfect Banana Cake — make.fun bounty entry.
// Writes one complete classic banana cake recipe to /output/entry.txt.
// The recipe is built on one pound each of flour, butter, sugar, eggs
// and very ripe bananas, with amounts in pounds and grams, mixing and
// baking steps with times and temperatures, two variation ideas and
// three fail-proof tips — 997 UTF-8 characters, inside the 1-1000 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "1 lb (454 g) each: flour, soft butter, sugar, eggs (9), very ripe bananas (4, black-speckled).",
  "Heat oven 175°C/350°F; grease and line a 9x5 loaf tin.",
  "Beat butter and sugar 4 min until pale and fluffy. Add eggs one at a time, then mashed banana and 1 tsp vanilla. Fold in flour, 1 tsp baking soda, pinch of salt, just until combined.",
  "Bake 60-70 min until deep golden; a skewer must come out clean. Cool 15 min in tin, then on rack.",
  "Moist, tender, buttery crumb; caramel-gold crust; warm banana-bread smell; deep honeyed banana flavour.",
  "VARIATIONS: 1) Chocolate swirl: swap 60 g flour for cocoa, fold in 100 g dark-chocolate chunks. 2) Spiced walnut crumble: 1 tsp cinnamon, 80 g toasted walnuts, top with brown-sugar butter crumbs.",
  "TIPS: 1) Stop the moment flour disappears: overmixing makes a tough, dry crumb. 2) Room-temperature eggs and butter; don't open the oven for 30 min, so it rises in one even dome. 3) Use near-black bananas: under-ripe fruit tastes flat; darker skin, stronger flavour.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
