import { useState } from "react";

export function ProductCard({ product }) {
  const { name, price, retailer, color, category, imageUrl } = product;
  const [imgError, setImgError] = useState(false);
  const showImage = imageUrl && !imgError;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg cursor-pointer flex flex-col">
      {/* Photo / color-swatch fallback */}
      <div
        className="w-full h-44 relative overflow-hidden flex-shrink-0"
        style={{ backgroundColor: color }}
      >
        {showImage ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          /* Fallback: styled color swatch so it never looks broken */
          <div className="w-full h-full flex items-end p-3">
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: "rgba(255,255,255,0.25)",
                color: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(4px)",
              }}
            >
              {category}
            </span>
          </div>
        )}

        {/* Subtle category pill overlay on photos */}
        {showImage && (
          <span className="absolute top-2.5 left-2.5 text-xs font-medium px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm text-stone-700 capitalize">
            {category}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-semibold text-stone-800 text-base leading-snug">{name}</h3>
          <p className="text-sm text-stone-400">{retailer}</p>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="font-semibold text-stone-800 text-base">
            ${price.toLocaleString()}
          </span>
          <button className="text-sm font-medium px-4 py-1.5 rounded-full border border-stone-200 text-stone-600 hover:border-[#C67B4F] hover:text-[#C67B4F] transition-colors">
            View
          </button>
        </div>
      </div>
    </div>
  );
}
