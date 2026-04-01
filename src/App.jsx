import { useState } from "react";
import { UploadStep } from "./pages/UploadStep";
import { VibeStep } from "./pages/VibeStep";
import { ResultsStep } from "./pages/ResultsStep";

export default function App() {
  const [step, setStep] = useState(1);
  const [imageUrl, setImageUrl] = useState(null);
  const [pieceName, setPieceName] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [vibeText, setVibeText] = useState("");

  function handleUploadContinue({ imageUrl: url, pieceName: name }) {
    setImageUrl(url);
    setPieceName(name);
    setStep(2);
  }

  function handleGenerate({ selectedTags: tags, vibeText: text }) {
    setSelectedTags(tags);
    setVibeText(text);
    setStep(3);
  }

  function handleStartOver() {
    setStep(1);
    setImageUrl(null);
    setPieceName("");
    setSelectedTags([]);
    setVibeText("");
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAFAF7" }}>
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-stone-100 bg-[#FAFAF7]/90 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-8 py-4 flex items-center justify-between">
          <button
            onClick={handleStartOver}
            className="font-semibold text-lg tracking-tight text-stone-800 hover:text-[#C67B4F] transition-colors"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            vibe furnish
          </button>

          <div className="flex items-center gap-4">
            {/* Step indicator */}
            <div className="hidden sm:flex items-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    backgroundColor: s === step ? "#C67B4F" : s < step ? "#D4A88A" : "#E0D8D0",
                    transform: s === step ? "scale(1.25)" : "scale(1)",
                  }}
                />
              ))}
            </div>

            {step > 1 && (
              <button
                onClick={handleStartOver}
                className="text-xs font-medium px-3 py-1.5 rounded-full border border-stone-200 text-stone-500 hover:border-[#C67B4F] hover:text-[#C67B4F] transition-colors"
              >
                Start over
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="px-8 py-14">
        {step === 1 && <UploadStep onContinue={handleUploadContinue} />}
        {step === 2 && (
          <VibeStep pieceName={pieceName} onGenerate={handleGenerate} />
        )}
        {step === 3 && (
          <ResultsStep
            imageUrl={imageUrl}
            pieceName={pieceName}
            selectedTags={selectedTags}
            vibeText={vibeText}
          />
        )}
      </main>
    </div>
  );
}
