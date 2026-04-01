import { catalog } from "../data/catalog";

// Maps VibeStep display tags → catalog style tags for scoring
const tagMapping = {
  "Mid-Century Modern": ["modern", "earthy"],
  "Scandinavian":       ["scandinavian", "minimalist"],
  "Japandi":            ["minimalist", "scandinavian", "earthy"],
  "Industrial":         ["industrial", "modern"],
  "Bohemian":           ["bohemian", "earthy"],
  "Minimalist":         ["minimalist"],
  "Coastal":            ["modern", "earthy"],
  "Art Deco":           ["glam", "modern"],
  "Rustic":             ["earthy", "cozy"],
  "Contemporary":       ["modern", "minimalist"],
  "Cozy":               ["cozy", "earthy"],
  "Airy":               ["minimalist", "scandinavian"],
  "Moody":              ["industrial", "glam"],
  "Warm":               ["earthy", "cozy"],
  "Small Space":        ["minimalist", "scandinavian"],
  "Pet-Friendly":       ["cozy", "earthy"],
};

// Score a catalog item: count how many of its style tags appear
// in the resolved catalog-tag set for the selected vibe tags.
function scoreProduct(product, resolvedTags) {
  return product.style.filter((s) => resolvedTags.includes(s)).length;
}

export function getRecommendations(selectedTags, n = 6) {
  const resolved = [...new Set(selectedTags.flatMap((t) => tagMapping[t] ?? []))];

  return [...catalog]
    .map((product) => ({ ...product, score: scoreProduct(product, resolved) }))
    .sort((a, b) => b.score - a.score || a.price - b.price)
    .slice(0, n);
}
