// This program prints one complete fried rice recipe and saves it
// as the entry text. Everything the cook needs is inside the string
// below: exact amounts, the order of the steps, and the heat and
// timing for each step, so a first-time cook never has to guess.
//
// I picked a salted egg yolk finish for the upgrade: the yolks melt
// into a golden, savoury coating over the grains, and a spoon of
// chilli crisp gives the whole pan a warm bite. Chicken thigh stays
// juicy at high heat, and the sauce is poured around the edge of
// the wok so the rice fries instead of stewing in liquid.
//
// Before writing anything out, the program checks its own text the
// way the contest gate will: it must be real text, between 1 and
// 1000 characters, and it must hold every part a complete recipe
// needs — sauce, protein, vegetables, egg, aromatics, two ways to
// change it up, and three tips for grains that stay separate, smoky
// and never soggy. If any part is missing the run fails loudly
// instead of handing in a half-finished recipe.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "SMOKY SALTED-EGG CHICKEN FRIED RICE / Serves 2. Rice: 3 cups day-old jasmine rice, fridge-cold. Sauce: 2 tbsp light soy, 1 tbsp oyster sauce, 1 tsp dark soy, 1 tsp sesame oil, 1 tsp sugar. Protein: 200g chicken thigh, diced, 1 tsp soy + 1 tsp cornstarch. Veg: 80g peas, 2 spring onions. Egg: 2 eggs, beaten. Aromatics: 3 garlic cloves, 1 tbsp ginger, 2 salted egg yolks, mashed. / Heat wok on HIGH 2 min until smoking. Oil 2 tbsp, fry chicken 3 min until browned; set aside. Same wok, HIGH: garlic + ginger 20 sec, egg 30 sec, scramble. Add rice, press flat, leave 1 min to char. Sauce around the edge, toss 2 min. Fold in yolks + 1 tbsp chilli crisp, peas, chicken, spring onion; toss 1 min. / Variations: 1) Prawn swap: 200g prawns, 2 min. 2) Veggie: smoked tofu + extra yolk. / Tips: 1) Separate grains: cold day-old rice, never fresh. 2) Smoky: smoking-hot wok, don't stir for the first minute. 3) Never soggy: sauce around the edge, never on top; wok never crowded.";

// Every label below has to appear in the text; a missing one means
// the recipe is incomplete, so the program stops instead of writing.
const REQUIRED_LABELS = [
  "Rice:",
  "Sauce:",
  "Protein:",
  "Veg:",
  "Egg:",
  "Aromatics:",
  "Variations:",
  "Tips:",
];

function checkRecipe(text: string): void {
  // The gate only accepts real text between 1 and 1000 characters.
  if (text.trim().length === 0) {
    throw new Error("recipe is empty");
  }
  if (text.length > 1000) {
    throw new Error(`recipe is ${text.length} characters, over the 1000 limit`);
  }
  // Each part of a complete recipe must be named in the text.
  for (const label of REQUIRED_LABELS) {
    if (!text.includes(label)) {
      throw new Error(`recipe is missing its ${label} section`);
    }
  }
  // Two variations and three tips, counted by their numbers.
  if (!text.includes("1)") || !text.includes("2)")) {
    throw new Error("recipe needs two variation ideas");
  }
  if (!text.includes("3)")) {
    throw new Error("recipe needs three tips");
  }
  // A beginner needs heat levels and times, not just ingredients:
  // the steps must name HIGH heat and at least one cooking time.
  if (!text.includes("HIGH")) {
    throw new Error("recipe names no heat level for its steps");
  }
  if (!text.includes("min")) {
    throw new Error("recipe names no cooking time for its steps");
  }
}

checkRecipe(RECIPE);

// The grader reads this exact file, so the folder is made first and
// the text is written unchanged, byte for byte, every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} characters)`);
