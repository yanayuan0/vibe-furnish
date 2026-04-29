import { catalog } from "../data/catalog";

// ── Tag mapping ───────────────────────────────────────────────────────────────
// Maps VibeStep display tags → catalog style tags.
// Each vibe maps ONLY to the catalog tags that genuinely capture that aesthetic,
// keeping aesthetics distinct (e.g. Japandi ≠ Scandinavian ≠ Minimalist).
const TAG_MAP = {
  "Mid-Century Modern": ["mid-century", "modern"],
  "Scandinavian":       ["scandinavian", "minimalist"],
  "Japandi":            ["japandi", "earthy"],
  "Industrial":         ["industrial", "modern"],
  "Bohemian":           ["bohemian", "rustic"],
  "Minimalist":         ["minimalist"],
  "Coastal":            ["coastal", "earthy"],
  "Art Deco":           ["glam", "modern"],
  "Rustic":             ["rustic", "earthy"],
  "Contemporary":       ["modern", "minimalist"],
  "Cozy":               ["cozy", "earthy"],
  "Airy":               ["minimalist", "scandinavian"],
  "Moody":              ["industrial", "glam"],
  "Warm":               ["mid-century", "earthy", "cozy"],
  "Small Space":        ["minimalist", "scandinavian"],
  "Pet-Friendly":       ["cozy", "rustic", "earthy"],
};

// ── Vibe text keyword → catalog tag boosts ────────────────────────────────────
const KEYWORD_MAP = {
  warm:          ["earthy", "cozy", "mid-century"],
  cozy:          ["cozy", "earthy"],
  natural:       ["earthy", "japandi", "rustic"],
  organic:       ["earthy", "japandi"],
  dark:          ["industrial", "glam"],
  moody:         ["industrial", "glam"],
  dramatic:      ["glam", "industrial"],
  light:         ["minimalist", "scandinavian"],
  airy:          ["minimalist", "scandinavian"],
  minimal:       ["minimalist", "japandi"],
  clean:         ["minimalist", "modern"],
  rustic:        ["rustic", "earthy"],
  vintage:       ["mid-century", "bohemian"],
  retro:         ["mid-century"],
  eclectic:      ["bohemian", "glam"],
  boho:          ["bohemian", "rustic"],
  coastal:       ["coastal", "earthy"],
  beach:         ["coastal"],
  luxe:          ["glam"],
  glamorous:     ["glam"],
  luxurious:     ["glam", "mid-century"],
  industrial:    ["industrial"],
  modern:        ["modern"],
  contemporary:  ["modern", "minimalist"],
  scandinavian:  ["scandinavian", "minimalist"],
  nordic:        ["scandinavian"],
  japanese:      ["japandi", "minimalist"],
  zen:           ["japandi", "minimalist"],
  wabi:          ["japandi", "earthy"],
  earthy:        ["earthy", "rustic"],
  textured:      ["bohemian", "rustic", "cozy"],
  layered:       ["bohemian", "cozy"],
};

// ── Color helpers ─────────────────────────────────────────────────────────────
function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

// Returns 0–4: how well the product color fits within the vibe palette.
function colorHarmonyBonus(productHex, palette) {
  if (!palette.length) return 0;
  const [pr, pg, pb] = hexToRgb(productHex);
  const minDist = Math.min(
    ...palette.map((hex) => {
      const [r, g, b] = hexToRgb(hex);
      return Math.sqrt((pr - r) ** 2 + (pg - g) ** 2 + (pb - b) ** 2);
    })
  );
  // max possible distance in RGB space ≈ 441. Score from 4→0 as distance grows.
  return Math.max(0, 4 * (1 - minDist / 200));
}

// ── Scoring ───────────────────────────────────────────────────────────────────
function scoreProduct(product, resolvedTags, vibeKeywordTags, palette) {
  // 1. Style tag overlap (primary signal) — each match is worth 3 pts
  const tagScore =
    product.style.filter((s) => resolvedTags.includes(s)).length * 3;

  // 2. Vibe text keyword bonus — max 4 pts
  const keywordScore = Math.min(
    4,
    product.style.filter((s) => vibeKeywordTags.includes(s)).length * 2
  );

  // 3. Color harmony with the vibe palette — max 4 pts
  const colorScore = colorHarmonyBonus(product.color, palette);

  return tagScore + keywordScore + colorScore;
}

// ── Category diversity ────────────────────────────────────────────────────────
// Picks up to `n` products while trying to cover all furniture categories.
// Each category group gets at most `cap` slots, then remaining slots fill
// from whichever scored highest regardless of category.
const CATEGORY_CAPS = { sofa: 1, chair: 1, table: 1, rug: 1, lamp: 1, decor: 1 };

function pickDiverse(sorted, n) {
  const caps = { ...CATEGORY_CAPS };
  const picked = [];
  const leftover = [];

  for (const product of sorted) {
    if (picked.length >= n) break;
    const remaining = caps[product.category] ?? 1;
    if (remaining > 0) {
      picked.push(product);
      caps[product.category] = remaining - 1;
    } else {
      leftover.push(product);
    }
  }

  // Fill any remaining slots with highest-scoring leftovers
  for (const product of leftover) {
    if (picked.length >= n) break;
    picked.push(product);
  }

  return picked;
}

// ── Public API ────────────────────────────────────────────────────────────────
export function getRecommendations(
  selectedTags,
  { vibeText = "", palette = [] } = {},
  n = 6
) {
  const resolvedTags = [
    ...new Set(selectedTags.flatMap((t) => TAG_MAP[t] ?? [])),
  ];

  const words = vibeText.toLowerCase().split(/\W+/).filter(Boolean);
  const vibeKeywordTags = [
    ...new Set(
      words.flatMap((w) =>
        Object.entries(KEYWORD_MAP)
          .filter(([kw]) => w.includes(kw) || kw.includes(w))
          .flatMap(([, tags]) => tags)
      )
    ),
  ];

  const scored = catalog
    .map((p) => ({
      ...p,
      score: scoreProduct(p, resolvedTags, vibeKeywordTags, palette),
    }))
    .sort((a, b) => b.score - a.score || a.price - b.price);

  return pickDiverse(scored, n);
}
