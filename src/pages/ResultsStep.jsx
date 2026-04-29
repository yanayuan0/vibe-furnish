import { useMemo } from "react";
import { MoodBoard } from "../components/MoodBoard";
import { PaletteStrip } from "../components/PaletteStrip";
import { ProductCard } from "../components/ProductCard";
import { getPaletteForTags } from "../utils/colorHelpers";
import { getRecommendations } from "../utils/recommendations";

export function ResultsStep({ imageUrl, pieceName, selectedTags, vibeText }) {
  const palette = useMemo(() => getPaletteForTags(selectedTags), [selectedTags]);
  const products = useMemo(
    () => getRecommendations(selectedTags, { vibeText, palette }),
    [selectedTags, vibeText, palette]
  );

  const vibeName = selectedTags.length
    ? selectedTags.slice(0, 2).join(" × ")
    : "Your Vibe";

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl">{vibeName}</h1>
        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: "#C67B4F" }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {vibeText && (
          <p className="text-sm text-stone-400 italic mt-1">"{vibeText}"</p>
        )}
      </div>

      {/* Color palette */}
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-stone-600">Palette</p>
        <PaletteStrip colors={palette} />
      </div>

      {/* Mood board */}
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-stone-600">Mood board</p>
        <MoodBoard imageUrl={imageUrl} palette={palette} products={products.slice(0, 4)} />
        {pieceName && (
          <p className="text-xs text-stone-400 text-center">
            Centered around: <span className="text-stone-600 font-medium">{pieceName}</span>
          </p>
        )}
      </div>

      {/* Product recommendations */}
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-medium text-stone-600">Recommended pieces</p>
          <p className="text-xs text-stone-400 mt-0.5">
            Matched to your style tags
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
