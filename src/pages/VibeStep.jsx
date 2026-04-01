import { useState } from "react";
import { TagSelector } from "../components/TagSelector";

const STYLE_TAGS = [
  "Mid-Century Modern", "Scandinavian", "Japandi", "Industrial",
  "Bohemian", "Minimalist", "Coastal", "Art Deco",
  "Rustic", "Contemporary", "Cozy", "Airy",
  "Moody", "Warm", "Small Space", "Pet-Friendly",
];

const MAX_TAGS = 4;

export function VibeStep({ pieceName, onGenerate }) {
  const [selected, setSelected] = useState([]);
  const [vibeText, setVibeText] = useState("");

  function toggleTag(tag) {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  const canGenerate = selected.length > 0 || vibeText.trim().length > 0;

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-4xl mb-2">
          {pieceName ? `What's the vibe around your ${pieceName}?` : "What's your vibe?"}
        </h1>
        <p className="text-stone-500 text-base">
          Pick up to {MAX_TAGS} style tags, describe your vision, or both.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-stone-700">Style tags</p>
          <p className="text-xs text-stone-400">
            {selected.length} / {MAX_TAGS} selected
          </p>
        </div>
        <TagSelector
          tags={STYLE_TAGS}
          selected={selected}
          onToggle={toggleTag}
          maxSelected={MAX_TAGS}
        />
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-stone-700">
          Describe your vision{" "}
          <span className="text-stone-300 font-normal">(optional)</span>
        </label>
        <textarea
          value={vibeText}
          onChange={(e) => setVibeText(e.target.value)}
          placeholder="e.g. Warm and inviting, lots of natural textures, maybe some plants and terracotta…"
          rows={4}
          className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-800 placeholder-stone-300 outline-none focus:border-[#C67B4F] transition-colors resize-none bg-white"
        />
      </div>

      <button
        onClick={() => onGenerate({ selectedTags: selected, vibeText })}
        disabled={!canGenerate}
        className="w-full py-4 rounded-2xl text-white font-semibold text-sm tracking-wide transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:opacity-90 hover:enabled:-translate-y-0.5"
        style={{ backgroundColor: "#C67B4F" }}
      >
        Generate Mood Board
      </button>
    </div>
  );
}
