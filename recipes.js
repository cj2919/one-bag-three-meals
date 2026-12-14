// Ingredient keys are shared by the picker and matcher. Values are amounts for one serving.
// Each art key selects an illustration from the food sprite sheets.
const recipes = [
  {
    name: "Tomato spinach pasta", cuisine: "Italian", difficulty: "Easy", minutes: 25, art: "tomato-pasta",
    ingredients: { pasta: "100 g dry pasta", tomatoes: "1 cup chopped tomatoes", spinach: "1 cup spinach" },
    steps: ["Boil the pasta according to the package and save a splash of the cooking water.", "Simmer the tomatoes in oil with a pinch of salt until saucy. Stir in the spinach to wilt.", "Toss with the pasta and a splash of cooking water."],
  },
  {
    name: "Quick spinach pasta", cuisine: "Italian", difficulty: "Easy", minutes: 15, art: "green-pasta",
    ingredients: { pasta: "100 g dry pasta", spinach: "2 cups spinach" },
    steps: ["Cook the pasta according to the package.", "While the pasta cooks, wilt the spinach in a little oil and salt. Toss with the drained pasta and a spoonful of pasta water."],
  },
  {
    name: "Roasted tomato pasta", cuisine: "Italian", difficulty: "Easy", minutes: 40, art: "tomato-pasta",
    ingredients: { pasta: "100 g dry pasta", tomatoes: "1½ cups tomatoes" },
    steps: ["Heat the oven to 425°F (220°C). Halve the tomatoes and toss with oil and salt.", "Roast until soft and browned at the edges, about 25 minutes. Cook the pasta while the tomatoes roast.", "Mash the tomatoes lightly and toss with the drained pasta."],
  },
  {
    name: "Tomato and egg stir-fry", cuisine: "Chinese", difficulty: "Easy", minutes: 15, art: "tomato-egg",
    ingredients: { tomatoes: "2 tomatoes", eggs: "2 eggs" },
    steps: ["Beat the eggs with a pinch of salt. Scramble them in oil, then transfer to a plate.", "Cook tomato wedges in the same pan until they release their juices. Fold the eggs back in and heat through."],
  },
  {
    name: "Spinach and egg fried rice", cuisine: "Chinese", difficulty: "Medium", minutes: 20, art: "cn-fried-rice",
    ingredients: { "cooked rice": "1 cup cooked rice", spinach: "1 cup spinach", eggs: "1 egg", "soy sauce": "2 tsp soy sauce" },
    steps: ["Scramble the egg in a hot oiled pan until set, then transfer to a plate.", "Stir-fry the cooked rice and spinach until the rice is steaming and the spinach wilts. Add soy sauce and fold in the egg."],
  },
  {
    name: "Soy tofu and tomato stir-fry", cuisine: "Chinese", difficulty: "Easy", minutes: 25, art: "tofu-skillet",
    ingredients: { tofu: "150 g firm tofu", tomatoes: "2 tomatoes", "soy sauce": "2 tsp soy sauce" },
    steps: ["Pat the tofu dry, cube it, and pan-fry in oil until golden.", "Stir in tomato wedges and cook until juicy. Add the soy sauce and simmer briefly."],
  },
  {
    name: "Spinach and egg rice bowl", cuisine: "Japanese", difficulty: "Easy", minutes: 15, art: "rice-bowl",
    ingredients: { "cooked rice": "1 cup cooked rice", spinach: "1 cup spinach", eggs: "2 eggs", "soy sauce": "2 tsp soy sauce" },
    steps: ["Reheat the rice until steaming. Wilt the spinach in a lightly oiled pan.", "Beat the eggs with a little soy sauce, then scramble until set. Serve the eggs and spinach over the rice."],
  },
  {
    name: "Miso tofu and spinach soup", cuisine: "Japanese", difficulty: "Easy", minutes: 20, art: "jp-miso-soup",
    ingredients: { tofu: "150 g tofu", spinach: "1 cup spinach", miso: "1 tbsp miso" },
    steps: ["Simmer cubed tofu in 1½ cups of water for 5 minutes. Add spinach and cook until wilted.", "Take the pot off the heat. Whisk the miso into a little broth, then stir it back into the soup."],
  },
  {
    name: "Japanese rolled omelet with rice", cuisine: "Japanese", difficulty: "Advanced", minutes: 30, art: "jp-rolled-omelet",
    ingredients: { eggs: "3 eggs", "cooked rice": "1 cup cooked rice", "soy sauce": "1 tsp soy sauce" },
    steps: ["Beat the eggs with soy sauce and a tablespoon of water. Heat a small, lightly oiled skillet.", "Pour in a thin layer of egg. When almost set, roll it to one side. Repeat with thin layers, rolling each around the last.", "Cook the roll until set throughout, then slice and serve with steaming rice."],
  },
  {
    name: "Kimchi fried rice", cuisine: "Korean", difficulty: "Easy", minutes: 15, art: "kr-kimchi-rice",
    ingredients: { "cooked rice": "1 cup cooked rice", kimchi: "½ cup chopped kimchi", eggs: "1 egg" },
    steps: ["Stir-fry kimchi in oil for 2 minutes, then add the cooked rice and stir until steaming.", "Fry the egg until the white and yolk are set, then place it over the rice."],
  },
  {
    name: "Kimchi tofu stew", cuisine: "Korean", difficulty: "Medium", minutes: 25, art: "kr-kimchi-stew",
    ingredients: { kimchi: "¾ cup chopped kimchi", tofu: "150 g tofu", "soy sauce": "2 tsp soy sauce" },
    steps: ["Sauté the kimchi in a little oil for 3 minutes. Add 1½ cups water and the soy sauce.", "Simmer 10 minutes, then add sliced tofu and simmer for another 5 minutes."],
  },
  {
    name: "Crispy potato and kimchi pancake", cuisine: "Korean", difficulty: "Advanced", minutes: 35, art: "kr-pancake",
    ingredients: { potatoes: "1 large potato", kimchi: "½ cup chopped kimchi", flour: "3 tbsp flour" },
    steps: ["Grate the potato and squeeze it dry. Mix with chopped kimchi and flour.", "Press into a thin pancake in a hot oiled skillet. Cook until crisp and golden underneath.", "Slide onto a plate, flip back into the pan, and cook until crisp and the potato is cooked through."],
  },
  {
    name: "Tomato spinach grilled cheese", cuisine: "American", difficulty: "Easy", minutes: 15, art: "us-grilled-cheese",
    ingredients: { bread: "2 slices of bread", cheese: "2 slices of melting cheese", tomatoes: "½ tomato", spinach: "½ cup spinach" },
    steps: ["Layer the cheese, thin tomato slices, and spinach between the bread.", "Cook in a lightly oiled skillet over medium heat until golden on both sides and the cheese melts."],
  },
  {
    name: "Tomato and bean skillet", cuisine: "American", difficulty: "Easy", minutes: 20, art: "stew",
    ingredients: { "cooked beans": "¾ cup cooked or canned beans", tomatoes: "1 cup chopped tomatoes", spinach: "1 cup spinach" },
    steps: ["Simmer the tomatoes in a little oil and salt until they soften. Add the drained beans and cook until hot.", "Fold in spinach until wilted. Mash a few beans to thicken the sauce."],
  },
  {
    name: "Crispy pasta skillet", cuisine: "American", difficulty: "Medium", minutes: 30, art: "tomato-pasta",
    ingredients: { pasta: "100 g dry pasta", tomatoes: "¾ cup chopped tomatoes", spinach: "½ cup spinach", cheese: "¼ cup grated cheese" },
    steps: ["Cook and drain the pasta. Spread it in a hot oiled skillet and let it crisp on one side.", "Stir in the tomatoes and spinach until hot and wilted. Sprinkle on the cheese and cover briefly to melt."],
  },
];

function addCuisineRecipes(cuisine, dishes) {
  for (const [name, minutes, difficulty, art, ingredients, steps] of dishes) {
    recipes.push({ name, cuisine, minutes, difficulty, art, ingredients, steps });
  }
}

addCuisineRecipes("Chinese", [
  ["Ginger cabbage and egg skillet", 15, "Easy", "detail-cabbage-egg", { cabbage: "2 cups shredded cabbage", eggs: "2 eggs", ginger: "1 tsp grated ginger" },
    ["Stir-fry the ginger and cabbage in oil until the cabbage softens.", "Push the cabbage aside, scramble the eggs until set, then toss together and salt to taste."]],
  ["Soy-garlic noodles", 15, "Easy", "noodles", { noodles: "100 g dried noodles", garlic: "1 clove garlic", "soy sauce": "1 tbsp soy sauce" },
    ["Cook and drain the noodles, saving a splash of cooking water.", "Briefly fry chopped garlic in oil, then toss with noodles, soy sauce, and a splash of the cooking water."]],
  ["Carrot and egg fried rice", 15, "Easy", "cn-fried-rice", { "cooked rice": "1 cup cooked rice", carrots: "1 small carrot", eggs: "2 eggs" },
    ["Dice the carrot finely and stir-fry until tender.", "Scramble the eggs in the pan until set. Stir in rice and salt and fry until steaming."]],
  ["Scallion egg pancake", 20, "Medium", "detail-scallion-flatbread", { eggs: "2 eggs", flour: "⅓ cup flour", scallions: "2 scallions" },
    ["Whisk the eggs and flour with ⅓ cup water and a pinch of salt. Stir in sliced scallions.", "Pour into an oiled skillet. Cook until set around the edges, flip, and brown the other side."]],
  ["Ginger tofu and cabbage rice bowl", 20, "Easy", "cn-tofu-platter", { tofu: "150 g firm tofu", cabbage: "1 cup shredded cabbage", ginger: "1 tsp grated ginger", "cooked rice": "1 cup cooked rice" },
    ["Pan-fry cubes of tofu until golden, then add ginger and cabbage and cook until tender.", "Heat the rice until steaming and serve with the tofu and cabbage."]],
  ["Sesame cucumber noodles", 20, "Easy", "noodles", { noodles: "100 g dried noodles", cucumber: "½ cucumber", "soy sauce": "2 tsp soy sauce", "sesame oil": "1 tsp sesame oil" },
    ["Cook the noodles, rinse with cold water, and drain well.", "Slice the cucumber into thin strips. Toss with noodles, soy sauce, and sesame oil."]],
  ["Tomato and egg noodle soup", 20, "Easy", "noodle-soup", { tomatoes: "2 tomatoes", eggs: "1 egg", noodles: "100 g dried noodles" },
    ["Soften chopped tomatoes in oil, add two cups of water and salt, and bring to a simmer.", "Cook the noodles in the broth. Drizzle in beaten egg while stirring and simmer until the egg sets."]],
  ["Garlic broccoli and tofu stir-fry", 25, "Medium", "cn-tofu-platter", { broccoli: "1½ cups broccoli florets", tofu: "150 g firm tofu", garlic: "1 clove garlic", "soy sauce": "1 tbsp soy sauce" },
    ["Cube and pan-fry the tofu until golden. Transfer it to a plate.", "Stir-fry the broccoli and garlic with a splash of water until tender. Return the tofu and toss with soy sauce."]],
  ["Soy-braised potato and carrot bowl", 30, "Easy", "cn-braised-vegetables", { potatoes: "1 medium potato", carrots: "1 carrot", "soy sauce": "1 tbsp soy sauce" },
    ["Cube the potatoes and carrots and brown them briefly in oil.", "Add soy sauce and enough water to come halfway up the vegetables. Cover and simmer until tender, then uncover to reduce the sauce."]],
  ["Ginger mushroom fried rice", 20, "Medium", "cn-fried-rice", { "cooked rice": "1 cup cooked rice", mushrooms: "1 cup sliced mushrooms", ginger: "1 tsp grated ginger", "soy sauce": "2 tsp soy sauce" },
    ["Brown the mushrooms in a hot skillet. Add the ginger and stir briefly.", "Add rice and soy sauce and fry until the rice is steaming."]],
  ["Cabbage and tofu noodles", 25, "Easy", "noodles", { cabbage: "1 cup shredded cabbage", tofu: "150 g firm tofu", noodles: "100 g dried noodles", "soy sauce": "1 tbsp soy sauce" },
    ["Cook and drain the noodles. Pan-fry crumbled tofu until golden.", "Add the cabbage and cook until tender, then toss in noodles and soy sauce."]],
  ["Crispy scallion flatbread with egg", 40, "Advanced", "detail-scallion-flatbread", { flour: "¾ cup flour", scallions: "2 scallions", eggs: "1 egg" },
    ["Mix the flour with about ¼ cup warm water and salt, knead, and rest for 10 minutes.", "Roll thin, brush with oil, scatter scallions, then roll into a coil and flatten. Pan-fry both sides until cooked through.", "Fry the egg until set and serve on the flatbread."]],
]);

addCuisineRecipes("Japanese", [
  ["Miso butter noodles", 15, "Easy", "noodles", { noodles: "100 g dried noodles", miso: "1 tbsp miso", butter: "1 tbsp butter" },
    ["Cook the noodles and save a few spoonfuls of cooking water.", "Whisk miso with the saved water and butter, then toss with the hot noodles."]],
  ["Ginger chicken rice bowl", 25, "Medium", "jp-chicken-rice", { chicken: "150 g boneless chicken", ginger: "1 tsp grated ginger", "soy sauce": "1 tbsp soy sauce", "cooked rice": "1 cup cooked rice" },
    ["Slice the chicken and pan-fry it with ginger until fully cooked.", "Add soy sauce and a splash of water, then serve over reheated rice."]],
  ["Miso corn rice bowl", 15, "Easy", "rice-bowl", { "cooked rice": "1 cup cooked rice", corn: "½ cup corn kernels", miso: "2 tsp miso" },
    ["Sauté the corn until hot, then stir in the rice and heat until steaming.", "Dissolve miso in a spoonful of warm water and stir through the rice off the heat."]],
  ["Soy mushroom noodles", 20, "Easy", "noodles", { noodles: "100 g dried noodles", mushrooms: "1 cup sliced mushrooms", "soy sauce": "1 tbsp soy sauce" },
    ["Cook the noodles as directed and drain.", "Brown the mushrooms in oil. Add soy sauce and a splash of water, then toss with the noodles."]],
  ["Cabbage egg noodle stir-fry", 20, "Easy", "detail-yakisoba", { noodles: "100 g dried noodles", cabbage: "1 cup shredded cabbage", eggs: "1 egg", "soy sauce": "1 tbsp soy sauce" },
    ["Cook and drain the noodles. Sauté cabbage until tender.", "Scramble the egg alongside the cabbage until set, then toss with noodles and soy sauce."]],
  ["Miso-glazed carrots and tofu", 30, "Medium", "jp-seared-tofu", { carrots: "2 carrots", tofu: "150 g firm tofu", miso: "1 tbsp miso" },
    ["Slice the carrots thinly and cube the tofu. Pan-fry both in oil until the tofu browns and the carrots are tender.", "Whisk miso with warm water. Take the pan off the heat and toss with the glaze."]],
  ["Tuna and cucumber rice bowl", 15, "Easy", "rice-bowl", { tuna: "1 small can of tuna", cucumber: "½ cucumber", "cooked rice": "1 cup cooked rice", "soy sauce": "2 tsp soy sauce" },
    ["Reheat the rice until steaming and slice the cucumber.", "Top the rice with drained tuna and cucumber. Drizzle with soy sauce."]],
  ["Potato and carrot miso soup", 25, "Easy", "jp-miso-soup", { potatoes: "1 medium potato", carrots: "1 carrot", miso: "1 tbsp miso" },
    ["Dice the vegetables and simmer in two cups of water until tender.", "Turn off the heat. Dissolve the miso in a little warm broth and stir it back in."]],
  ["Pan-seared soy tofu and broccoli", 25, "Easy", "jp-seared-tofu", { tofu: "150 g firm tofu", broccoli: "1½ cups broccoli", "soy sauce": "1 tbsp soy sauce" },
    ["Pat tofu dry, slice, and sear in oil on both sides.", "Steam the broccoli with a splash of water in the covered pan. Add soy sauce and toss together."]],
  ["Cabbage and corn pancake", 30, "Medium", "pancake", { cabbage: "1 cup shredded cabbage", corn: "¼ cup corn", eggs: "1 egg", flour: "⅓ cup flour" },
    ["Whisk the egg and flour with ⅓ cup water and salt. Fold in cabbage and corn.", "Spread in an oiled skillet. Cook both sides until golden and the middle is set."]],
  ["Crispy soy rice cakes", 30, "Advanced", "pancake", { "cooked rice": "1½ cups cooked short-grain rice", "soy sauce": "1 tbsp soy sauce" },
    ["Warm the rice slightly, then firmly press it into thick patties with damp hands.", "Pan-fry both sides until crisp and hot throughout. Brush lightly with soy sauce and sear briefly."]],
  ["Spinach and sesame noodle bowl", 15, "Easy", "detail-sesame-noodles", { noodles: "100 g dried noodles", spinach: "2 cups spinach", "sesame oil": "1 tsp sesame oil", "soy sauce": "2 tsp soy sauce" },
    ["Add spinach to the noodles for their last minute of cooking. Drain well.", "Toss with sesame oil and soy sauce."]],
]);

addCuisineRecipes("Korean", [
  ["Soy-sesame egg rice", 15, "Easy", "detail-sesame-egg-rice", { "cooked rice": "1 cup cooked rice", eggs: "2 eggs", "soy sauce": "2 tsp soy sauce", "sesame oil": "1 tsp sesame oil" },
    ["Heat the rice until steaming. Fry the eggs in a skillet until set.", "Top the rice with eggs and season with soy sauce and sesame oil."]],
  ["Kimchi and egg noodles", 20, "Easy", "detail-kimchi-noodles", { kimchi: "½ cup kimchi", eggs: "2 eggs", noodles: "100 g dried noodles" },
    ["Boil and drain the noodles. Sauté the kimchi briefly in oil.", "Scramble the eggs in the same skillet until set and toss everything with the noodles."]],
  ["Gochujang tofu rice bowl", 25, "Easy", "kr-gochujang-rice", { tofu: "150 g firm tofu", gochujang: "1 tbsp gochujang", "cooked rice": "1 cup cooked rice" },
    ["Cube and brown the tofu in oil. Thin the gochujang with a spoonful of water and stir it into the tofu.", "Heat the rice until steaming, then top with the glazed tofu."]],
  ["Kimchi grilled cheese", 15, "Easy", "us-grilled-cheese", { kimchi: "¼ cup kimchi", bread: "2 slices bread", cheese: "2 slices melting cheese" },
    ["Drain and chop the kimchi. Sandwich it between the bread and cheese.", "Toast in an oiled skillet on both sides until golden and the cheese melts."]],
  ["Cucumber and tuna rice bowl", 15, "Easy", "detail-tuna-rice", { tuna: "1 small can of tuna", cucumber: "½ cucumber", "cooked rice": "1 cup cooked rice", gochujang: "2 tsp gochujang" },
    ["Heat the rice until steaming and dice the cucumber.", "Mix drained tuna with gochujang and a spoonful of water, then add to the rice with the cucumber."]],
  ["Scallion and carrot pancake", 25, "Medium", "kr-pancake", { scallions: "3 scallions", carrots: "1 carrot", flour: "½ cup flour", eggs: "1 egg" },
    ["Whisk flour, egg, and ½ cup water with salt. Stir in sliced scallions and grated carrot.", "Cook in a lightly oiled skillet until crisp underneath, then flip and cook through."]],
  ["Soy-glazed tofu with spinach", 20, "Easy", "tofu-skillet", { tofu: "150 g firm tofu", spinach: "1 cup spinach", "soy sauce": "1 tbsp soy sauce", scallions: "1 scallion" },
    ["Sear tofu slices until golden. Add spinach and let it wilt.", "Add soy sauce and a splash of water. Simmer briefly and top with sliced scallion."]],
  ["Gochujang cabbage noodles", 20, "Easy", "detail-kimchi-noodles", { noodles: "100 g dried noodles", cabbage: "1½ cups shredded cabbage", gochujang: "1 tbsp gochujang" },
    ["Cook and drain the noodles, saving a little cooking water.", "Stir-fry the cabbage until tender. Mix gochujang with the saved water, then toss with the cabbage and noodles."]],
  ["Kimchi potato hash", 30, "Medium", "us-potato-hash", { kimchi: "½ cup kimchi", potatoes: "1 large potato", eggs: "1 egg" },
    ["Dice the potato and pan-fry it covered with a splash of water until tender. Uncover to brown.", "Stir in chopped kimchi and top with a fried egg cooked until set."]],
  ["Broccoli and sesame rice bowl", 20, "Easy", "detail-vegetable-rice", { broccoli: "1½ cups broccoli", "cooked rice": "1 cup cooked rice", "sesame oil": "1 tsp sesame oil", "soy sauce": "2 tsp soy sauce" },
    ["Steam the broccoli until tender and heat the rice until steaming.", "Toss broccoli with soy sauce and sesame oil, then spoon over rice."]],
  ["Gochujang chicken and cabbage skillet", 30, "Medium", "cn-ginger-wok", { chicken: "150 g boneless chicken", cabbage: "1½ cups shredded cabbage", gochujang: "1 tbsp gochujang" },
    ["Cut the chicken into bite-size pieces and brown in oil.", "Add cabbage, gochujang, and a splash of water. Cook until the cabbage is tender and the chicken is cooked through."]],
  ["Crispy-bottom vegetable rice bowl", 35, "Advanced", "detail-vegetable-rice", { "cooked rice": "1 cup cooked rice", carrots: "1 carrot", spinach: "1 cup spinach", eggs: "1 egg", gochujang: "2 tsp gochujang" },
    ["Sauté grated carrots and spinach, then set them aside. Press the rice into an oiled skillet and cook until hot and crisp underneath.", "Fry the egg until set. Top the crispy rice with the vegetables, egg, and a spoonful of gochujang."]],
]);

addCuisineRecipes("Italian", [
  ["Garlic and oil pasta", 15, "Easy", "green-pasta", { pasta: "100 g dry pasta", garlic: "2 cloves garlic" },
    ["Cook the pasta and save a splash of its water.", "Gently cook sliced garlic in oil until pale gold. Toss with pasta, cooking water, and salt."]],
  ["Tomato and white bean stew", 25, "Easy", "it-minestrone", { "cooked beans": "¾ cup cooked white beans", tomatoes: "1 cup chopped tomatoes", garlic: "1 clove garlic" },
    ["Sauté chopped garlic and tomatoes in oil until soft.", "Add the beans and a little water. Simmer until thickened and season with salt."]],
  ["Broccoli cheese pasta", 20, "Easy", "green-pasta", { pasta: "100 g dry pasta", broccoli: "1 cup florets", cheese: "¼ cup grated cheese" },
    ["Cook the pasta, adding broccoli to the pot for the final four minutes.", "Drain, saving a little water. Toss with grated cheese and a splash of the water."]],
  ["Mushroom garlic pasta", 25, "Easy", "green-pasta", { pasta: "100 g dry pasta", mushrooms: "1 cup sliced mushrooms", garlic: "1 clove garlic" },
    ["Cook the pasta and save a splash of cooking water.", "Brown the mushrooms in oil, then stir in garlic. Toss with pasta and the reserved water."]],
  ["Tomato and tuna pasta", 25, "Easy", "tomato-pasta", { pasta: "100 g dry pasta", tomatoes: "1 cup chopped tomatoes", tuna: "1 small can of tuna" },
    ["Cook the pasta. Simmer the tomatoes in oil until saucy.", "Fold drained tuna into the sauce, warm through, and toss with the drained pasta."]],
  ["Spinach and cheese frittata", 25, "Medium", "it-frittata", { spinach: "1 cup spinach", eggs: "3 eggs", cheese: "¼ cup grated cheese" },
    ["Wilt the spinach in an oiled skillet. Beat the eggs with salt and grated cheese.", "Pour the eggs over the spinach, cover, and cook on low heat until set throughout."]],
  ["Tomato and bean toast", 15, "Easy", "it-bruschetta", { bread: "2 slices bread", tomatoes: "1 tomato", "cooked beans": "½ cup cooked white beans" },
    ["Toast the bread and mash the beans with oil and salt.", "Spread the beans over the toast and top with chopped tomatoes."]],
  ["Lemon spinach pasta", 20, "Easy", "green-pasta", { pasta: "100 g dry pasta", spinach: "1 cup spinach", lemon: "½ lemon" },
    ["Cook the pasta and wilt the spinach in a little oil.", "Toss together with lemon zest, a squeeze of juice, salt, and a splash of pasta water."]],
  ["Tomato and mozzarella toast", 15, "Easy", "it-bruschetta", { bread: "2 slices bread", tomatoes: "1 tomato", mozzarella: "60 g mozzarella" },
    ["Toast the bread on one side. Top the toasted side with sliced tomato and mozzarella.", "Broil briefly until the cheese melts and the edges turn golden."]],
  ["Crispy potato frittata", 35, "Medium", "it-frittata", { potatoes: "1 large potato", eggs: "3 eggs", onions: "½ onion" },
    ["Thinly slice the potato and onion. Cook them in oil until tender.", "Pour beaten eggs over the vegetables and cook gently, covered, until set in the center."]],
  ["Tomato and carrot minestrone", 30, "Easy", "it-minestrone", { tomatoes: "1 cup chopped tomatoes", carrots: "1 carrot", pasta: "60 g small pasta", "cooked beans": "½ cup cooked beans" },
    ["Sauté diced carrot and tomatoes, add two cups of water, and bring to a simmer.", "Add the pasta and cook until tender. Stir in the beans and heat through."]],
  ["Hand-cut potato gnocchi", 45, "Advanced", "it-gnocchi", { potatoes: "1 medium floury potato", flour: "⅓ cup flour", butter: "1 tbsp butter" },
    ["Peel and dice the potato. Boil until tender, drain well, and mash. Cool until you can handle it.", "Gently work in enough flour to form a soft dough. Roll into ropes, cut into pieces, and boil until they float and are tender.", "Drain and toss with melted butter and salt."]],
]);

addCuisineRecipes("American", [
  ["Cheesy egg toast", 15, "Easy", "toast", { bread: "2 slices bread", eggs: "2 eggs", cheese: "1 oz cheese" },
    ["Toast the bread. Scramble the eggs in a skillet until set.", "Add the cheese to melt and spoon the eggs over the toast."]],
  ["Tuna melt", 15, "Easy", "us-grilled-cheese", { bread: "2 slices bread", tuna: "1 small can of tuna", cheese: "2 slices cheese", mayonnaise: "1 tbsp mayonnaise" },
    ["Mix drained tuna with mayonnaise. Spread it on the bread and add cheese.", "Toast in a lightly oiled skillet on both sides until golden and melted."]],
  ["Tomato and corn skillet", 15, "Easy", "stew", { corn: "1 cup corn kernels", tomatoes: "1 cup chopped tomatoes", "cooked beans": "½ cup cooked beans" },
    ["Sauté the corn until hot and lightly browned.", "Add tomatoes and beans. Cook until the tomatoes soften and the beans are hot."]],
  ["Potato and egg breakfast hash", 30, "Easy", "us-potato-hash", { potatoes: "1 large potato", eggs: "2 eggs", onions: "½ onion" },
    ["Dice the potato and onion and cook them covered with a splash of water until tender.", "Uncover and brown in oil. Crack in the eggs, cover, and cook until set."]],
  ["Spinach and bean quesadilla", 15, "Easy", "us-quesadilla", { tortillas: "2 small flour tortillas", spinach: "1 cup spinach", "cooked beans": "½ cup cooked beans", cheese: "¼ cup grated cheese" },
    ["Wilt the spinach, then layer it with mashed beans and cheese between the tortillas.", "Toast in a skillet on both sides until the tortilla is crisp and the cheese melts."]],
  ["Cheesy broccoli baked potato", 20, "Easy", "detail-baked-potato", { potatoes: "1 large potato", broccoli: "½ cup broccoli florets", cheese: "¼ cup grated cheese" },
    ["Prick the potato and microwave until soft, turning halfway through. Steam the broccoli until tender.", "Split the potato, fill with broccoli and cheese, and microwave briefly to melt the cheese."]],
  ["Lemon chicken and broccoli", 30, "Medium", "cn-ginger-wok", { chicken: "150 g boneless chicken", broccoli: "1½ cups broccoli", lemon: "½ lemon" },
    ["Season the chicken and pan-fry until fully cooked. Set it aside.", "Steam the broccoli in the same pan with a splash of water. Serve together with squeezed lemon."]],
  ["One-pot macaroni and cheese", 25, "Easy", "us-mac-cheese", { pasta: "100 g elbow macaroni", milk: "¾ cup milk", cheese: "½ cup grated cheese" },
    ["Simmer macaroni in the milk plus ½ cup water, stirring often and adding water if needed.", "When the pasta is tender, remove from the heat and stir in the cheese until smooth."]],
  ["Black bean patties", 30, "Medium", "detail-bean-patties", { "cooked beans": "¾ cup cooked black beans", eggs: "1 egg", oats: "¼ cup rolled oats" },
    ["Mash the beans with the egg, oats, and salt. Let stand five minutes to thicken.", "Shape two patties and pan-fry on both sides until browned and cooked through."]],
  ["Creamy tomato soup and toast", 25, "Easy", "detail-tomato-soup", { tomatoes: "1½ cups chopped tomatoes", milk: "½ cup milk", bread: "2 slices bread" },
    ["Simmer tomatoes with a splash of water and salt until tender. Mash with a fork.", "Stir in the milk over low heat until warm. Serve with toasted bread."]],
  ["Corn and cheddar fritters", 25, "Medium", "detail-corn-fritters", { corn: "¾ cup corn kernels", cheese: "¼ cup grated cheddar", eggs: "1 egg", flour: "¼ cup flour" },
    ["Mix corn, cheese, egg, flour, and a pinch of salt.", "Drop spoonfuls into a lightly oiled skillet and flatten. Fry both sides until golden and set."]],
  ["Thin-crust skillet pizza", 45, "Advanced", "pizza", { flour: "¾ cup flour", "baking powder": "½ tsp baking powder", tomatoes: "1 cup chopped tomatoes", mozzarella: "70 g mozzarella" },
    ["Heat the oven to 450°F (230°C). Reduce tomatoes with oil and salt in a small pan until thick.", "Mix flour and baking powder with enough water to make a soft dough. Roll thin and transfer to an oiled ovenproof skillet.", "Spread on the tomatoes and mozzarella, then bake until the crust is browned and cooked through."]],
]);

addCuisineRecipes("Chinese", [
  ["Chicken and broccoli stir-fry with rice", 25, "Easy", "cn-tofu-platter", { chicken: "150 g boneless chicken", broccoli: "1 cup broccoli florets", rice: "⅓ cup uncooked white rice", "soy sauce": "1 tbsp soy sauce", garlic: "1 clove garlic" },
    ["Start the rice according to the package directions. While it cooks, slice the chicken and mince the garlic.", "Stir-fry the chicken in a little oil. Add the broccoli, garlic, soy sauce, and a splash of water. Cook until the broccoli is tender and the thickest pieces of chicken reach 165°F (74°C). Serve over the rice."]],
  ["Ginger chicken and cabbage skillet", 20, "Easy", "cn-ginger-wok", { chicken: "150 g boneless chicken", cabbage: "2 cups sliced cabbage", ginger: "1 tsp grated ginger", "soy sauce": "1 tbsp soy sauce" },
    ["Slice the chicken and sear it in oil. Stir in the cabbage, ginger, and a splash of water.", "Cover briefly to soften the cabbage. Stir in the soy sauce and cook until the chicken reaches 165°F (74°C)."]],
  ["Garlic broccoli and cabbage rice bowl", 25, "Easy", "cn-fried-rice", { broccoli: "1 cup broccoli florets", cabbage: "1 cup shredded cabbage", rice: "⅓ cup uncooked white rice", garlic: "1 clove garlic", "soy sauce": "2 tsp soy sauce" },
    ["Cook the rice according to the package directions.", "Stir-fry broccoli and cabbage in oil until tender. Add minced garlic and soy sauce, toss, and serve over the rice."]],
]);

addCuisineRecipes("Japanese", [
  ["Simmered chicken and cabbage rice bowl", 25, "Easy", "jp-chicken-rice", { chicken: "150 g boneless chicken", cabbage: "1½ cups sliced cabbage", rice: "⅓ cup uncooked white rice", "soy sauce": "1 tbsp soy sauce" },
    ["Start cooking the rice according to the package directions. Cut the chicken into bite-size pieces.", "Simmer the chicken and cabbage in ½ cup water with soy sauce until the cabbage is soft and the chicken reaches 165°F (74°C). Spoon both over the rice with a little cooking liquid."]],
  ["Miso chicken and broccoli soup", 25, "Easy", "jp-miso-soup", { chicken: "150 g boneless chicken", broccoli: "1 cup broccoli florets", miso: "1 tbsp miso" },
    ["Slice the chicken and simmer it in 1½ cups water. Add broccoli toward the end and simmer until tender and the chicken reaches 165°F (74°C).", "Take the pot off the heat. Stir miso into a ladleful of the broth, then return it to the pot."]],
]);

addCuisineRecipes("Korean", [
  ["Gochujang chicken and cabbage rice bowl", 25, "Easy", "kr-gochujang-rice", { chicken: "150 g boneless chicken", cabbage: "1½ cups shredded cabbage", rice: "⅓ cup uncooked white rice", gochujang: "2 tsp gochujang" },
    ["Cook the rice according to the package directions. Thin the gochujang with a spoonful of water.", "Pan-fry bite-size chicken pieces in oil, then add cabbage and the gochujang mixture. Cook until the cabbage wilts and the chicken reaches 165°F (74°C). Serve over rice."]],
  ["Sesame chicken and broccoli skillet", 20, "Easy", "tofu-skillet", { chicken: "150 g boneless chicken", broccoli: "1½ cups broccoli florets", "soy sauce": "2 tsp soy sauce", "sesame oil": "1 tsp sesame oil" },
    ["Cut the chicken into bite-size pieces and sear in cooking oil. Add broccoli and a splash of water, then cover briefly to steam it.", "Uncover and check that the chicken has reached 165°F (74°C). Toss with soy sauce and sesame oil."]],
]);

addCuisineRecipes("American", [
  ["One-pot chicken, broccoli, and rice", 30, "Easy", "cn-ginger-wok", { chicken: "150 g boneless chicken", broccoli: "1 cup broccoli florets", rice: "⅓ cup uncooked white rice", garlic: "1 clove garlic" },
    ["Cut chicken into small, even pieces and brown in a small oiled pot. Stir in minced garlic, rice, a pinch of salt, and the amount of water directed on the rice package.", "Cover and simmer until the rice is nearly tender. Add broccoli and continue steaming until the rice and broccoli are tender and the chicken reaches 165°F (74°C)."]],
  ["Potato and broccoli soup", 30, "Easy", "miso-soup", { potatoes: "1 medium potato", broccoli: "1 cup broccoli florets", milk: "½ cup milk" },
    ["Dice the potato and simmer in 1 cup salted water until tender, adding the broccoli when the potato is nearly soft.", "Mash some of the potato to thicken the soup. Stir in the milk and warm gently."]],
]);

addCuisineRecipes("Italian", [
  ["Tomato and cabbage rice soup", 30, "Easy", "it-minestrone", { tomatoes: "1 cup chopped tomatoes", cabbage: "1 cup shredded cabbage", rice: "¼ cup uncooked white rice", garlic: "1 clove garlic" },
    ["Sauté minced garlic and chopped tomatoes in a little oil. Stir in cabbage, rice, a pinch of salt, and 2 cups water.", "Simmer until the cabbage is soft and the rice is tender. Add water if you prefer a thinner soup."]],
]);


