'use strict';

const { scaleRecipe } = require('./scale');

function renderCard(recipe, opts = {}) {
  if (opts.serves) recipe = scaleRecipe(recipe, opts.serves);
  const lines = [`# ${recipe.title}`, `Serves ${recipe.serves}`, ''];
  for (const ing of recipe.ingredients) lines.push(`- ${ing.qty} ${ing.unit} ${ing.name}`);
  return lines.join('\n');
}

module.exports = { renderCard };
