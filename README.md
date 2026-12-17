# One Bag, Three Meals

**Team members:** Josslyn Shi, Carina Jin, and Xinran Xu

We built One Bag, Three Meals for busy students who want to cook with what they already have. It’s easy to forget about a few ingredients or run out of ideas for dinner. Our app turns those ingredients into a three-day meal plan so students can spend less time deciding what to cook and waste less food.

[Try the live app](https://cj2919.github.io/one-bag-three-meals/)

## Main features and how to use them

1. **Use What I Have.** Click or tap illustrated ingredient cards to pack your grocery bag, or drag them in with a mouse. You can search, add your own ingredients, remove items, and star the ones you want to use first. Select **Done** to see your plan.
2. **Surprise Me.** Get meal ideas right away without filling the bag. In either mode, **Filters** lets you change the cooking time for each day, cuisine preferences, cooking experience, and whether meals can repeat. The defaults are 30 minutes per day, no cuisine preference, and Beginner.
3. **Explore and adjust your plan.** Select a packed ingredient above the plan to highlight the meals that use it. Open **View recipe** for ingredients, seasonings, and cooking steps, or use **Replace** to try a different meal for that day. Check off items on the shopping list and look for an optional prep tip when one is available.
4. **Rescue an unused ingredient.** The progress bar counts how many of your selected ingredient types appear in the plan. **Rescue me** looks for a suitable meal that uses the ingredient while keeping the ingredients already covered. A rescue can change one meal or fill an open day. The progress bar and shopping list update with the plan, and **Undo** restores the previous plan after the latest rescue.

## Technologies used

- **HTML** structures the page and its pop-up dialogs.
- **CSS** styles the layout, illustrations, and animations.
- **JavaScript** handles interactions, builds meal plans, and updates the page.

## Computational thinking

- **Decomposition.** We broke the project into smaller tasks, such as packing the bag, choosing meals, and building the shopping list.
- **Pattern recognition.** We look for ingredients that appear across recipes. We also compare flavors and cooking methods to give the plan some variety.
- **Abstraction.** Each recipe follows the same structure, with fields for ingredients, cuisine, time, difficulty, and steps. The planner uses ingredient names to compare recipes with what’s in the bag.
- **Algorithm design.** We filter recipes by time and cooking experience, then compare possible plans based on cuisine preferences, ingredient priorities, pantry coverage, missing items, and meal variety. The app remembers which recipes it has already shown for each day when you use **Replace**.

## Current limitations

The app uses a fixed recipe catalog. Adding a custom ingredient doesn’t create a new recipe, and some days may stay open if no suitable meal fits. Recommendations match ingredient names, so they can’t tell whether you have enough for every meal. Your bag, filters, plan, and shopping checklist reset when you reload the page.
