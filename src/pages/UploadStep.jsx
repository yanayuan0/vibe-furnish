import { useRef } from "react";
import { useImageUpload } from "../hooks/useImageUpload";

export function UploadStep({ onContinue }) {
  const { imageUrl, handleFile, isDragging, dragHandlers } = useImageUpload();
  const inputRef = useRef(null);
  const nameRef = useRef(null);

  function handleContinue() {
    onContinue({ imageUrl, pieceName: nameRef.current?.value.trim() || "" });
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-4xl mb-2">Start with your anchor piece</h1>
        <p className="text-stone-500 text-base">
          Upload a photo of the furniture or decor you want to build around.
        </p>
      </div>

      {/* Drop zone */}
      <div
        {...dragHandlers}
        onClick={() => !imageUrl && inputRef.current?.click()}
        className={[
          "relative rounded-2xl border-2 border-dashed transition-colors overflow-hidden",
          isDragging
            ? "border-[#C67B4F] bg-orange-50"
            : imageUrl
            ? "border-stone-200"
            : "border-stone-300 hover:border-[#C67B4F] cursor-pointer",
        ].join(" ")}
        style={{ minHeight: "260px" }}
      >
        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              alt="Uploaded anchor piece"
              className="w-full h-64 object-cover"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              className="absolute bottom-3 right-3 text-xs bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-stone-200 text-stone-600 hover:border-[#C67B4F] hover:text-[#C67B4F] transition-colors"
            >
              Replace
            </button>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
            <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-stone-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="font-medium text-stone-700">Drop your photo here</p>
              <p className="text-sm text-stone-400 mt-0.5">or click to browse</p>
            </div>
            <p className="text-xs text-stone-300">JPG, PNG, WEBP · max 10 MB</p>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {/* Optional name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-600">
          Name this piece <span className="text-stone-300 font-normal">(optional)</span>
        </label>
        <input
          ref={nameRef}
          type="text"
          placeholder="e.g. Walnut credenza, vintage velvet sofa…"
          className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-800 placeholder-stone-300 outline-none focus:border-[#C67B4F] transition-colors bg-white"
        />
      </div>

      {imageUrl && (
        <button
          onClick={handleContinue}
          className="w-full py-4 rounded-2xl text-white font-semibold text-sm tracking-wide transition-all hover:opacity-90 hover:-translate-y-0.5"
          style={{ backgroundColor: "#C67B4F" }}
        >
          Continue →
        </button>
      )}
    </div>
  );
}
