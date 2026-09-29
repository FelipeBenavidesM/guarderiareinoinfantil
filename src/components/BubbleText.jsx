// Título "REINO INFANTIL" con cada letra de un color, como el efecto
// de letras 3D del sitio original.
export default function BubbleText({ text, size = 46 }) {
  const palette = ["#E63946", "#2EC4B6", "#E91E8C", "#FFC145", "#FF8C42", "#7B2CBF", "#2E86F6", "#22C55E"];
  let idx = 0;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {text.split("").map((ch, i) => {
        if (ch === " ") return <span key={i} style={{ width: size * 0.32 }} />;
        const color = palette[idx % palette.length];
        idx++;
        return (
          <span
            key={i}
            className="ri-display"
            style={{ fontSize: size, fontWeight: 700, color, textShadow: "2px 3px 0 rgba(0,0,0,0.18)", lineHeight: 1 }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
}
