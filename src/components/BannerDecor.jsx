// Formas geométricas traslúcidas de fondo, iguales a las que aparecen
// en los banners de color del sitio original (círculos, triángulos,
// cuadrados y una estrella, todo muy sutil).
export default function BannerDecor() {
  const shapes = [
    { top: "8%", left: "4%", size: 60, type: "circle" },
    { top: "60%", left: "10%", size: 40, type: "circle" },
    { top: "20%", left: "22%", size: 46, type: "triangle" },
    { top: "65%", left: "88%", size: 50, type: "circle" },
    { top: "15%", left: "92%", size: 44, type: "square" },
    { top: "45%", left: "70%", size: 36, type: "star" },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {shapes.map((s, i) => (
        <div key={i} style={{ position: "absolute", top: s.top, left: s.left, width: s.size, height: s.size, opacity: 0.16 }}>
          {s.type === "circle" && (
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", border: "3px solid #fff" }} />
          )}
          {s.type === "square" && (
            <div style={{ width: "100%", height: "100%", border: "3px solid #fff", transform: "rotate(12deg)" }} />
          )}
          {s.type === "triangle" && (
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: `${s.size / 2}px solid transparent`,
                borderRight: `${s.size / 2}px solid transparent`,
                borderBottom: `${s.size}px solid rgba(255,255,255,0.9)`,
              }}
            />
          )}
          {s.type === "star" && <span style={{ fontSize: s.size, color: "#fff" }}>★</span>}
        </div>
      ))}
    </div>
  );
}
