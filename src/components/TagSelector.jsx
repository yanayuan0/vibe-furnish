export function TagSelector({ tags, selected, onToggle, maxSelected }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => {
        const isSelected = selected.includes(tag);
        const isDisabled = !isSelected && selected.length >= maxSelected;
        return (
          <button
            key={tag}
            onClick={() => !isDisabled && onToggle(tag)}
            disabled={isDisabled}
            className={[
              "px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150",
              isSelected
                ? "border-transparent text-white"
                : isDisabled
                ? "border-stone-200 text-stone-300 cursor-not-allowed bg-transparent"
                : "border-stone-300 text-stone-600 bg-transparent hover:border-[#C67B4F] hover:text-[#C67B4F]",
            ].join(" ")}
            style={isSelected ? { backgroundColor: "#C67B4F", borderColor: "#C67B4F" } : {}}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
