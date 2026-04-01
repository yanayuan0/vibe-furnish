import { vibePalettes } from "../data/vibePalettes";

// Returns 5 colors representing the combined palette for selected tags.
// Takes the first color from each selected tag's palette, then fills
// remaining slots from the first tag's full palette.
export function getPaletteForTags(selectedTags) {
  if (!selectedTags.length) {
    return ["#C67B4F", "#D4A853", "#8B6F52", "#E8E4DC", "#F5EDD6"];
  }

  const lead = vibePalettes[selectedTags[0]] ?? [];
  const accent = selectedTags.slice(1).map((tag) => vibePalettes[tag]?.[0]).filter(Boolean);
  const combined = [...new Set([...accent, ...lead])];
  return combined.slice(0, 5);
}

// Build a CSS linear-gradient string from two adjacent palette colors.
export function tileGradient(palette, index) {
  const a = palette[index % palette.length];
  const b = palette[(index + 1) % palette.length];
  return `linear-gradient(135deg, ${a}, ${b})`;
}
