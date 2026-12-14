document.querySelector("#year").textContent = new Date().getFullYear();

const difficultyLevels = ["Easy", "Medium", "Advanced"];
const experienceLevels = { Beginner: "Easy", Intermediate: "Medium", Experienced: "Advanced" };
const ingredientOptions = document.querySelector(".ingredient-options");
const editorDialogs = document.querySelectorAll(".editor-dialog");
const mealGrid = document.querySelector(".meal-grid");
const planSummary = document.querySelector(".plan-summary");
const replacementFeedback = document.querySelector(".replacement-feedback");
const cardTemplate = document.querySelector("#meal-card-template");
const recipeDialog = document.querySelector("#recipe-details");
const planner = document.querySelector(".planner");
const mealPlan = document.querySelector("#meal-plan");
const planTitle = document.querySelector("#plan-title");
const planDescription = document.querySelector("#plan-description");
const pantrySummary = document.querySelector(".pantry-summary");
const plannerMenu = document.querySelector(".floating-menu");
const prepTip = document.querySelector(".prep-tip");
const shoppingList = document.querySelector(".shopping-list");
const checkedShoppingItems = new Set();

let activeMode = "pantry";
let surpriseDraw = 0;
let surpriseRanking;
let lastSurpriseRecipes = new Set();
let currentPlan = [];
let currentChoicesKey;
let shownRecipesByDay = [];
const ingredientFeedback = document.querySelector(".ingredient-feedback");
const selectedIngredients = new Set();
const priorityIngredients = new Set();
const ingredientGroups = {
  protein: new Set(["chicken", "chicken feet", "cooked beans", "eggs", "tofu", "tuna"]),
  vegetables: new Set(["broccoli", "cabbage", "carrots", "corn", "cucumber", "mushrooms", "onions", "scallions", "spinach", "tomatoes"]),
  carbs: new Set(["bread", "cooked rice", "flour", "noodles", "oats", "pasta", "potatoes", "rice", "tortillas"]),
};
const seasonings = new Set([
  "baking powder", "cooking oil", "garlic", "ginger", "gochujang", "mayonnaise",
  "miso", "pepper", "salt", "sesame oil", "soy sauce", "sugar", "vinegar",
]);
const ingredientAliases = new Map([
  ["chicken foot", "chicken feet"],
  ["tomato", "tomatoes"],
  ["egg", "eggs"],
  ["potato", "potatoes"],
  ["carrot", "carrots"],
  ["onion", "onions"],
  ["mushroom", "mushrooms"],
  ["noodle", "noodles"],
  ["scallion", "scallions"],
  ["green onion", "scallions"],
  ["green onions", "scallions"],
  ["spring onion", "scallions"],
  ["spring onions", "scallions"],
  ["cooked bean", "cooked beans"],
  ["canned beans", "cooked beans"],
  ["uncooked rice", "rice"],
  ["dry rice", "rice"],
  ["white rice", "rice"],
  ["oil", "cooking oil"],
  ["olive oil", "cooking oil"],
  ["vegetable oil", "cooking oil"],
  ["canola oil", "cooking oil"],
  ["black pepper", "pepper"],
]);

function ingredientKey(name) {
  const cleaned = name.trim().toLowerCase().replace(/\s+/g, " ");
  return ingredientAliases.get(cleaned) ?? cleaned;
}

const ingredientRows = new Map();

function addIngredientOption(ingredient) {
  const row = document.createElement("div");
  row.className = "ingredient-option";
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.name = "ingredient";
  input.value = ingredient;
  input.checked = selectedIngredients.has(ingredient);
  label.append(input, ingredient === "rice" ? " Rice (uncooked)" : " " + ingredient);

  const star = document.createElement("button");
  star.type = "button";
  star.className = "ingredient-star";
  star.setAttribute("aria-label", `Prioritize ${ingredient}`);
  star.setAttribute("aria-pressed", "false");
  star.textContent = "☆";
  star.hidden = !input.checked;
  row.append(label, star);

  input.addEventListener("change", () => {
    if (input.checked) {
      selectedIngredients.add(ingredient);
    } else {
      selectedIngredients.delete(ingredient);
      priorityIngredients.delete(ingredient);
      star.setAttribute("aria-pressed", "false");
      star.textContent = "☆";
    }
    star.hidden = !input.checked;
  });

  star.addEventListener("click", () => {
    const prioritized = !priorityIngredients.has(ingredient);
    if (prioritized) {
      priorityIngredients.add(ingredient);
    } else {
      priorityIngredients.delete(ingredient);
    }
    star.setAttribute("aria-pressed", String(prioritized));
    star.textContent = prioritized ? "★" : "☆";
    renderPlan();
  });

  const group = Object.keys(ingredientGroups).find((name) => ingredientGroups[name].has(ingredient)) ?? "other";
  ingredientOptions.querySelector(`[data-ingredient-group="${group}"] .ingredient-group`).append(row);
  ingredientRows.set(ingredient, { row, input, star });
}

function foodNames(recipe) {
  return Object.keys(recipe.ingredients).filter((name) => !seasonings.has(name));
}

const catalogIngredients = new Set(recipes.flatMap(foodNames));
[...catalogIngredients].sort().forEach(addIngredientOption);

const ingredientSearch = document.querySelector("#ingredient-search");
function filterIngredientPicker() {
  const query = ingredientKey(ingredientSearch.value);
  for (const [name, { row }] of ingredientRows) {
    row.hidden = !name.includes(query);
  }
  for (const group of ingredientOptions.children) {
    group.hidden = !group.querySelector(".ingredient-option:not([hidden])");
  }
  document.querySelector("#ingredient-search-empty").hidden = Boolean(
    ingredientOptions.querySelector("fieldset:not([hidden])")
  );
}
ingredientSearch.addEventListener("input", filterIngredientPicker);

const customIngredient = document.querySelector("#custom-ingredient");
customIngredient.addEventListener("input", () => {
  customIngredient.setCustomValidity("");
  ingredientFeedback.textContent = "";
});
document.querySelector(".add-ingredient-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = ingredientKey(customIngredient.value);
  if (!name) {
    customIngredient.setCustomValidity("Enter an ingredient name.");
    customIngredient.reportValidity();
    return;
  }

  if (seasonings.has(name)) {
    ingredientFeedback.textContent = `${name} is listed with seasonings in recipe details. You can leave it off your pantry list.`;
    return;
  }

  const existing = ingredientRows.get(name);
  const alreadySelected = selectedIngredients.has(name);
  selectedIngredients.add(name);
  if (existing) {
    existing.input.checked = true;
    existing.star.hidden = false;
  } else {
    addIngredientOption(name);
  }

  customIngredient.value = "";
  ingredientSearch.value = "";
  filterIngredientPicker();
  customIngredient.focus();
  const action = alreadySelected ? "Already selected" : "Added";
  const catalogNote = catalogIngredients.has(name) ? "" : " No recipes in the catalog use this ingredient yet.";
  ingredientFeedback.textContent = `${action}: ${name}.${catalogNote}`;
  renderPlan();
});

function selectedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

// Keep flavor and technique independent from the illustrated serving dish.
function mealProfile(recipe) {
  const name = recipe.name.toLowerCase();
  const foods = recipe.ingredients;
  const methods = [
    ["microwave", /baked potato/],
    ["roast", /roasted|skillet pizza/],
    ["griddle", /pancake|frittata|omelet|fritters|flatbread|rice cakes|patties/],
    ["simmer", /\bsoup\b|\bstew\b|minestrone|braised|simmered|one-pot chicken|bean skillet|corn skillet/],
    ["toast", /toast$|grilled cheese|tuna melt|quesadilla/],
    ["stir-fry", /stir-fry|fried rice|crispy pasta skillet/],
    ["sear", /skillet|pan-seared|hash|glazed|lemon chicken|crispy-bottom/],
    ["toss", /pasta|noodles|gnocchi|macaroni/],
    ["rice bowl", /rice/],
  ];
  const method = methods.find(([, pattern]) => pattern.test(name))?.[0] ?? "sear";
  let flavor = "mild savory";
  if (foods.kimchi || foods.gochujang) flavor = "tangy chili";
  else if (foods.miso) flavor = "miso";
  else if (foods["sesame oil"]) flavor = "nutty sesame";
  else if (foods.ginger) flavor = "ginger";
  else if (foods.lemon) flavor = "lemon";
  else if (foods["soy sauce"]) flavor = "soy savory";
  else if (foods.cheese || foods.mozzarella || foods.milk) flavor = "creamy";
  else if (foods.tomatoes) flavor = "tomato";
  else if (foods.garlic) flavor = "garlic";
  const mainBase = ["noodles", "pasta", "rice", "cooked rice", "bread", "potatoes", "tortillas"]
    .find((ingredient) => foods[ingredient]);
  return { method, flavor, mainBase: mainBase === "cooked rice" ? "rice" : mainBase };
}

function mealPairScore(left, right, mixCuisines) {
  const sameMethod = left.profile.method === right.profile.method;
  const sameFlavor = left.profile.flavor === right.profile.flavor;
  const shared = left.reuseFoods.filter((name) => right.reuseFoods.includes(name)).length;
  const sharedRecipeFoods = left.foods.filter((name) => right.foods.includes(name)).length;
  const similarBase = sharedRecipeFoods >= 2
    && sharedRecipeFoods * 3 >= Math.max(left.foods.length, right.foods.length) * 2;

  let score = Math.min(shared, 2);
  if (mixCuisines && left.recipe.cuisine !== right.recipe.cuisine) score += 2;
  if (!sameMethod) score += 2;
  if (!sameFlavor) score += 2;
  if (left.profile.mainBase && left.profile.mainBase === right.profile.mainBase) score -= 2;
  if (sameMethod && (sameFlavor || similarBase)) score -= 3;
  return score;
}

function planMeals(days, options, ingredientFlags, allowRepeats, replacement, mixCuisines, surprise) {
  const choices = days.map((day, index) => {
    if (replacement && index !== replacement.day) {
      const existing = replacement.plan[index];
      return [existing ? options.find((option) => option.recipe === existing.recipe) : null];
    }
    const alreadyShown = replacement?.shown;
    const available = options.filter(({ recipe }) => recipe.minutes <= day.minutes && !alreadyShown?.has(recipe));
    if (!replacement) available.push(null);
    return available;
  });
  if (replacement && choices[replacement.day].length === 0) return [];

  const optionIndices = new Map(options.map((option, index) => [option, index]));
  const pairScores = options.map((option, index) =>
    Int8Array.from(options.slice(0, index), (previous) => mealPairScore(option, previous, mixCuisines))
  );
  const ingredientUses = new Uint8Array(ingredientFlags.length);
  const current = [];
  let bestPlan = [];
  let bestScore = [-1];
  let tiedPlans = 0;

  // Filling the plan and respecting cuisine come first. Use starred foods and
  // selected proteins before favoring pantry-only meals, coverage, and variety.
  function search(day, filled, preferred, starred, proteins, exact, covered, repeats, missing, variety, earlyStars, minutes) {
    const daysRemaining = days.length - day;
    if (filled + daysRemaining < bestScore[0]) return;
    if (filled + daysRemaining === bestScore[0] && preferred + daysRemaining < bestScore[1]) return;

    if (day === days.length) {
      // A fresh Surprise Me draw favors a different menu after the existing
      // fit criteria, with a small random weight alongside pairwise variety.
      const newMenu = surprise && current.some((option) => option && !surprise.previous.has(option.recipe));
      const score = [filled, preferred, starred, proteins, exact, covered, -missing, -repeats,
        Number(Boolean(newMenu)), variety, earlyStars, -minutes];
      const difference = score.findIndex((value, index) => value !== bestScore[index]);
      if (difference !== -1 && score[difference] > bestScore[difference]) {
        bestScore = score;
        bestPlan = current.slice();
        tiedPlans = 1;
      } else if (difference === -1 && replacement) {
        // Choose uniformly among swaps with the same score.
        tiedPlans += 1;
        if (Math.random() < 1 / tiedPlans) bestPlan = current.slice();
      }
      return;
    }

    for (const option of choices[day]) {
      if (!option) {
        current.push(null);
        search(day + 1, filled, preferred, starred, proteins, exact, covered, repeats, missing, variety, earlyStars, minutes);
        current.pop();
        continue;
      }
      const previous = current.indexOf(option);
      const repeat = previous !== -1;
      if (repeat && (!allowRepeats || current.lastIndexOf(option) !== previous)) continue;

      const recipeIndex = optionIndices.get(option);
      let varietyGain = surprise?.weights.get(option.recipe) ?? 0;
      for (const prior of current) {
        if (!prior || prior === option) continue;
        const priorIndex = optionIndices.get(prior);
        varietyGain += pairScores[Math.max(recipeIndex, priorIndex)][Math.min(recipeIndex, priorIndex)];
      }

      let newlyCovered = 0;
      let newStars = 0;
      let newProteins = 0;
      for (const index of option.pantryIndices) {
        if (ingredientUses[index] === 0) {
          newlyCovered += 1;
          newStars += Number(ingredientFlags[index].starred);
          newProteins += Number(ingredientFlags[index].protein);
        }
        ingredientUses[index] += 1;
      }

      current.push(option);
      search(day + 1, filled + 1, preferred + Number(option.sameCuisine), starred + newStars,
        proteins + newProteins, exact + Number(option.exact), covered + newlyCovered, repeats + Number(repeat),
        missing + option.missing.length, variety + varietyGain, earlyStars + newStars * daysRemaining,
        minutes + option.recipe.minutes);
      current.pop();

      for (const index of option.pantryIndices) ingredientUses[index] -= 1;
    }

  }

  search(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  return bestPlan;
}

function renderPlan(replacementDay) {
  const isSurprise = activeMode === "surprise";
  const ingredients = isSurprise ? new Set() : selectedIngredients;
  const cuisines = selectedValues("cuisine");
  const experience = selectedValues("experience")[0];
  const allowRepeats = document.querySelector('[name="allow-repeat"]').checked;
  const days = [...document.querySelectorAll(".day-times select")].map((select) => ({
    name: select.name,
    minutes: Number(select.value),
  }));
  const replacing = Number.isInteger(replacementDay);
  const choicesKey = JSON.stringify([
    activeMode, isSurprise ? surpriseDraw : null, [...ingredients].sort(),
    isSurprise ? [] : [...priorityIngredients].sort(), cuisines, experience, allowRepeats,
    days.map(({ minutes }) => minutes),
  ]);

  if (!replacing) {
    if (choicesKey === currentChoicesKey) return;
    currentChoicesKey = choicesKey;
    shownRecipesByDay = days.map(() => new Set());
  }

  replacementFeedback.textContent = "";
  if (!isSurprise && !ingredients.size) {
    currentPlan = [];
    mealGrid.replaceChildren();
    planSummary.textContent = "Choose a few main ingredients to see your meal suggestions.";
    renderPantrySummary(ingredients, []);
    prepTip.hidden = true;
    prepTip.open = false;
    renderShoppingList([]);
    return;
  }

  const ingredientIndices = new Map([...ingredients].map((name, index) => [name, index]));
  const ingredientFlags = [...ingredients].map((name) => ({
    starred: priorityIngredients.has(name),
    protein: ingredientGroups.protein.has(name),
  }));
  const maxDifficulty = difficultyLevels.indexOf(experienceLevels[experience]);
  const options = recipes
    .filter((recipe) => difficultyLevels.indexOf(recipe.difficulty) <= maxDifficulty)
    .map((recipe) => {
      const names = foodNames(recipe);
      const pantryFoods = names.filter((name) => ingredients.has(name));
      const missing = isSurprise ? [] : names.filter((name) => !ingredients.has(name));
      const sameCuisine = cuisines.length === 0 || cuisines.includes(recipe.cuisine);
      return {
        recipe,
        missing,
        sameCuisine,
        isSurprise,
        exact: sameCuisine && missing.length === 0,
        foods: names,
        profile: mealProfile(recipe),
        reuseFoods: isSurprise ? names : pantryFoods,
        pantryIndices: pantryFoods.map((name) => ingredientIndices.get(name)),
      };
    })
    .filter((option) =>
      (isSurprise || option.pantryIndices.length > 0) &&
      option.missing.length <= 2 &&
      (option.sameCuisine || option.missing.length === 0)
    );

  const replacement = replacing
    ? { day: replacementDay, plan: currentPlan, shown: shownRecipesByDay[replacementDay] }
    : undefined;
  const plan = planMeals(days, options, ingredientFlags, allowRepeats, replacement, cuisines.length === 0,
    isSurprise && !replacing ? surpriseRanking : undefined);

  if (replacing && !plan[replacementDay]) {
    const status = mealGrid.children[replacementDay].querySelector(".meal-swap-status");
    status.textContent = `No more suitable meals for ${days[replacementDay].name} with your current choices.`;
    return;
  }

  currentPlan = plan;
  plan.forEach((option, index) => {
    if (option) shownRecipesByDay[index].add(option.recipe);
  });
  mealGrid.replaceChildren(...days.map((day, index) => {
    const option = plan[index];
    const suggestion = option && { ...option, repeat: plan.indexOf(option) !== plan.lastIndexOf(option) };
    return createMealCard(day, suggestion, index);
  }));

  const suggestions = plan.filter(Boolean);
  if (isSurprise) lastSurpriseRecipes = new Set(suggestions.map(({ recipe }) => recipe));
  const exactCount = suggestions.filter((option) => option.exact).length;
  const alternativeCount = suggestions.length - exactCount;
  const counts = [`${exactCount} ${isSurprise ? "meal ideas" : "pantry matches"}`];
  if (alternativeCount) counts.push(`${alternativeCount} ${alternativeCount === 1 ? "alternative" : "alternatives"}`);
  if (suggestions.length < days.length) counts.push(`${days.length - suggestions.length} open`);
  planSummary.textContent = `${counts.join(" · ")} · ${cuisines.join(", ") || "All cuisines"} · ${experience}`;
  if (!isSurprise) renderPantrySummary(ingredients, suggestions);
  renderPrepTip(days, plan);
  renderShoppingList(suggestions);

  if (replacing) {
    replacementFeedback.textContent = `${days[replacementDay].name} replaced with ${plan[replacementDay].recipe.name}.`;
    mealGrid.children[replacementDay].querySelector(".replace-trigger").focus({ preventScroll: true });
  }
}

function renderShoppingList(suggestions) {
  shoppingList.hidden = suggestions.length === 0;
  const missing = suggestions.flatMap(({ foods }) => foods.filter((food) => !selectedIngredients.has(food)));
  const items = [...new Set(missing)].sort();
  const summary = shoppingList.querySelector(".shopping-summary");
  const list = shoppingList.querySelector(".shopping-items");
  summary.textContent = items.length === 0
    ? "No additional ingredients needed. Seasonings are listed in each recipe."
    : "Check off what you’ve picked up or already have. Seasonings are listed in each recipe.";
  list.replaceChildren(...items.map((item) => {
    const row = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checkedShoppingItems.has(item);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) checkedShoppingItems.add(item);
      else checkedShoppingItems.delete(item);
    });
    label.append(checkbox, item === "rice" ? "Rice (uncooked)" : item);
    row.append(label);
    return row;
  }));
}

function renderPrepTip(days, plan) {
  const dryFoods = ["rice", "pasta", "noodles", "flour", "oats"];
  const candidates = [...dryFoods, ...ingredientGroups.vegetables, "lemon"];
  prepTip.hidden = true;
  for (const food of candidates) {
    const uses = plan.flatMap((option, index) =>
      option?.reuseFoods.includes(food) ? [{ option, day: days[index].name }] : []
    );
    if (new Set(uses.map(({ option }) => option.recipe)).size < 2) continue;

    const sharedDays = new Intl.ListFormat("en").format(uses.map(({ day }) => day));
    prepTip.querySelector("p").textContent = dryFoods.includes(food)
      ? `You’ll use ${food} on ${sharedDays}. Check the recipe amounts and measure each portion ahead of time.`
      : `You’ll use ${food} on ${sharedDays}. Compare how the recipes call for it to be prepared and group any shared prep steps.`;
    prepTip.hidden = false;
    return;
  }
  prepTip.open = false;
}

function renderPantrySummary(ingredients, suggestions) {
  const used = new Set(suggestions.flatMap(({ recipe }) => Object.keys(recipe.ingredients)));
  const selected = [...ingredients].sort();
  const usedFromPantry = selected.filter((name) => used.has(name));
  const leftovers = selected.filter((name) => !used.has(name));
  const unsupported = selected.filter((name) => !catalogIngredients.has(name));

  document.querySelector("#pantry-used").textContent = usedFromPantry.join(", ") || "No selected ingredients used yet.";
  document.querySelector("#pantry-left").textContent = leftovers.join(", ") || "No unused selections.";
  const note = document.querySelector("#pantry-unsupported");
  note.hidden = unsupported.length === 0;
  note.textContent = unsupported.length ? `No recipes in the catalog use: ${unsupported.join(", ")}.` : "";
}

function suggestionNote(option) {
  const notes = [];
  if (!option.sameCuisine) {
    const pantryNote = option.isSurprise ? "" : " Uses what you have.";
    notes.push(`Different cuisine: ${option.recipe.cuisine}.${pantryNote}`);
  }
  if (option.missing.length) notes.push(`Missing ${option.missing.length}: ${option.missing.join(", ")}.`);
  if (option.repeat) notes.push("Also suggested for another day.");
  return notes.join(" ");
}

function createMealCard(day, option, index) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.classList.add(["coral", "gold", "green"][index]);
  card.querySelector(".meal-day").textContent = day.name;
  card.querySelector(".meal-time").textContent = option
    ? `${option.recipe.minutes} min` : `${day.minutes} min available`;
  const heading = card.querySelector("h3");
  heading.id = `meal-title-${index}`;
  card.setAttribute("aria-labelledby", heading.id);
  const meta = card.querySelector(".meal-meta");
  const trigger = card.querySelector(".recipe-trigger");
  const replace = card.querySelector(".replace-trigger");

  if (!option) {
    card.classList.add("empty-meal");
    heading.textContent = "No suggestion for this day";
    const details = card.querySelector(".meal-empty-copy");
    details.textContent = activeMode === "pantry"
      ? "Try adding another ingredient or broadening your filters."
      : "Try broadening your filters.";
    details.hidden = false;
    meta.remove();
    card.querySelector(".meal-actions").remove();
    return card;
  }

  const { recipe } = option;
  const thumbnail = card.querySelector(".meal-thumbnail");
  thumbnail.dataset.art = recipe.art;
  thumbnail.hidden = false;
  const note = card.querySelector(".meal-note");
  note.textContent = suggestionNote(option);
  note.hidden = !note.textContent;
  heading.textContent = recipe.name;
  meta.textContent = `${recipe.cuisine} · ${recipe.difficulty}`;
  trigger.setAttribute("aria-describedby", heading.id);
  trigger.addEventListener("click", () => openRecipe(option, trigger));
  replace.setAttribute("aria-describedby", heading.id);
  replace.addEventListener("click", () => renderPlan(index));
  return card;
}

function fillList(list, entries) {
  list.replaceChildren(...entries.map((entry) => {
    const item = document.createElement("li");
    item.textContent = entry;
    return item;
  }));
}

function openRecipe(option, trigger) {
  const { recipe, missing } = option;
  recipeDialog.querySelector("#recipe-title").textContent = recipe.name;
  recipeDialog.querySelector(".recipe-meta").textContent =
    `${recipe.cuisine} · ${recipe.difficulty} · ${recipe.minutes} min · 1 serving`;
  recipeDialog.querySelector(".meal-illustration .food-sticker").dataset.art = recipe.art;
  const note = recipeDialog.querySelector(".recipe-note");
  note.textContent = suggestionNote(option);
  note.hidden = !note.textContent;
  const foods = foodNames(recipe);
  fillList(recipeDialog.querySelector(".recipe-ingredients"), foods.map((name) => {
    const amount = recipe.ingredients[name];
    return missing.includes(name) ? `${amount} (missing)` : amount;
  }));
  const recipeSeasonings = Object.entries(recipe.ingredients)
    .filter(([name]) => seasonings.has(name))
    .map(([, amount]) => amount);
  const instructions = recipe.steps.join(" ").replace(/sesame oil/gi, "");
  if (/\bsalt\b|season to taste/i.test(instructions)) recipeSeasonings.push("Salt, to taste");
  if (/\boil(?:ed)?\b/i.test(instructions)) recipeSeasonings.push("Cooking oil, as needed");
  fillList(recipeDialog.querySelector(".recipe-seasonings"), recipeSeasonings.length ? recipeSeasonings : ["None needed"]);
  fillList(recipeDialog.querySelector(".recipe-steps"), recipe.steps);
  trigger.focus({ preventScroll: true });
  recipeDialog.showModal();
}

function showMode(mode) {
  const isPantry = mode === "pantry";
  activeMode = mode;
  planner.hidden = false;
  plannerMenu.hidden = false;
  pantrySummary.hidden = !isPantry;
  plannerMenu.querySelectorAll("[data-pantry-control]").forEach((control) => {
    control.hidden = !isPantry;
  });
  if (!isPantry) {
    surpriseDraw += 1;
    surpriseRanking = {
      previous: lastSurpriseRecipes,
      weights: new Map(recipes.map((recipe) => [recipe, Math.floor(Math.random() * 4)])),
    };
  }
  planTitle.textContent = isPantry ? "Your three-day plan" : "Your surprise plan";
  planDescription.textContent = isPantry ? "Meal ideas based on what you have." : "Three dinner ideas ready to try.";
  renderPlan();
}

function revealPlan() {
  mealPlan.focus({ preventScroll: true });
  mealPlan.scrollIntoView({ block: "start" });
}

function openEditor(id, trigger) {
  const dialog = document.getElementById(id);
  dialog.returnValue = "";
  trigger.focus({ preventScroll: true });
  dialog.showModal();
  return dialog;
}

document.querySelector('[data-mode="pantry"]').addEventListener("click", (event) => {
  showMode("pantry");
  const dialog = openEditor("ingredients", event.currentTarget);
  dialog.addEventListener("close", () => {
    if (dialog.returnValue === "done") revealPlan();
  }, { once: true });
});

document.querySelector('[data-mode="surprise"]').addEventListener("click", () => {
  showMode("surprise");
  revealPlan();
});

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    openEditor(button.dataset.open, button);
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

const preferences = document.querySelector("#filters");
const noPreference = preferences.querySelector(".no-preference");
const cuisineChoices = preferences.querySelectorAll('[name="cuisine"]');
const preferenceFeedback = preferences.querySelector("#preference-feedback");

function syncNoPreference() {
  noPreference.setAttribute("aria-pressed", String(selectedValues("cuisine").length === 0));
}

noPreference.addEventListener("click", () => {
  cuisineChoices.forEach((choice) => { choice.checked = false; });
  preferenceFeedback.textContent = "";
  syncNoPreference();
  renderPlan();
});

preferences.addEventListener("change", () => {
  preferenceFeedback.textContent = "";
  syncNoPreference();
});

preferences.querySelector(".reset-preferences").addEventListener("click", () => {
  preferences.querySelectorAll("input").forEach((input) => { input.checked = input.defaultChecked; });
  document.querySelectorAll(".day-times select").forEach((select) => {
    select.value = [...select.options].find((option) => option.defaultSelected).value;
  });
  syncNoPreference();
  renderPlan();
  preferenceFeedback.textContent = "Defaults restored, including cook time.";
});

editorDialogs.forEach((dialog) => dialog.addEventListener("change", renderPlan));
syncNoPreference();

if (location.hash === "#meal-plan") {
  showMode("pantry");
}
