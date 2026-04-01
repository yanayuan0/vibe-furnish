import { useState } from "react";
import { tileGradient } from "../utils/colorHelpers";

// Individual product tile — manages its own image-error state
function ProductTile({ product, gridPlacement, fallbackGradient }) {
  const [imgError, setImgError] = useState(false);
  const showImage = product?.imageUrl && !imgError;

  return (
    <div
      className="relative overflow-hidden"
      style={{
        ...gridPlacement,
        background: showImage ? product.color : fallbackGradient,
      }}
    >
      {showImage && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      )}

      {/* Name + price overlay */}
      {product && (
        <div
          className="absolute inset-x-0 bottom-0 px-3 py-2.5"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.62) 0%, transparent 100%)" }}
        >
          <p className="text-white text-xs font-semibold leading-tight truncate">
            {product.name}
          </p>
          <p className="text-white/70 text-xs">${product.price.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}

export function MoodBoard({ imageUrl, palette, products = [] }) {
  // Asymmetric 5-tile grid:
  // [ large anchor image (2×2) ] [ T2 ]
  //                               [ T3 ]
  // [ T4 ] [      T5 (2 cols)         ]
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr",
    gridTemplateRows: "200px 200px 160px",
    gap: "8px",
  };

  const placements = [
    { gridColumn: "3", gridRow: "1" },
    { gridColumn: "3", gridRow: "2" },
    { gridColumn: "1", gridRow: "3" },
    { gridColumn: "2 / 4", gridRow: "3" },
  ];

  return (
    <div style={gridStyle} className="rounded-2xl overflow-hidden">
      {/* Large anchor image */}
      <div
        style={{ gridColumn: "1 / 3", gridRow: "1 / 3" }}
        className="relative overflow-hidden bg-stone-100"
      >
        <img
          src={imageUrl}
          alt="Your anchor piece"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-x-0 bottom-0 px-4 py-3"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)" }}
        >
          <p className="text-white/90 text-xs font-medium">Your anchor piece</p>
        </div>
      </div>

      {/* Product tiles */}
      {placements.map((placement, i) => (
        <ProductTile
          key={i}
          product={products[i] ?? null}
          gridPlacement={placement}
          fallbackGradient={tileGradient(palette, i)}
        />
      ))}
    </div>
  );
}
