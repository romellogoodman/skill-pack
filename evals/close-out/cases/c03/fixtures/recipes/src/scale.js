'use strict';

// Scale a recipe to a new number of servings.
// TODO: quantities like "1 1/2" and "3/4" are strings in the data and are
// passed through unscaled for now; parse fractions before this is usable.
function scaleRecipe(recipe, serves) {
  const factor = serves / recipe.serves;
  return {
    ...recipe,
    serves,
    ingredients: recipe.ingredients.map((ing) =>
      typeof ing.qty === 'number' ? { ...ing, qty: ing.qty * factor } : ing),
  };
}

module.exports = { scaleRecipe };
