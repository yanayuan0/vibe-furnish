export function PaletteStrip({ colors }) {
  return (
    <div className="flex gap-2">
      {colors.map((color, i) => (
        <div
          key={i}
          title={color}
          className="flex-1 h-10 rounded-lg transition-transform hover:scale-105"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}
