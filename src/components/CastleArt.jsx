// Ilustración del castillo del hero, dibujada en SVG (nada de imágenes
// externas) para que el hero se vea completo aunque no hayas puesto
// tus fotos todavía.
export default function CastleArt() {
  return (
    <svg viewBox="0 0 320 240" style={{ width: "100%", maxWidth: 480, height: "auto" }}>
      <ellipse cx="46" cy="34" rx="32" ry="17" fill="#fff" opacity="0.9" />
      <ellipse cx="76" cy="28" rx="22" ry="14" fill="#fff" opacity="0.9" />
      <ellipse cx="266" cy="52" rx="26" ry="14" fill="#fff" opacity="0.85" />
      <circle cx="280" cy="34" r="17" fill="#FFC145" />
      {["#EF476F", "#FF8C42", "#FFC145", "#7CC576", "#3FA9E8", "#8B5CF6"].map((c, i) => (
        <circle key={c} cx="160" cy="232" r={112 - i * 14} fill="none" stroke={c} strokeWidth="9" />
      ))}
      <ellipse cx="160" cy="234" rx="172" ry="26" fill="#8BD17C" />
      <rect x="78" y="168" width="164" height="40" fill="#5B6FE0" rx="4" />
      <rect x="70" y="128" width="34" height="80" fill="#7C6CF0" rx="3" />
      <polygon points="70,128 104,128 87,102" fill="#4A3AA8" />
      <polygon points="82,90 82,102 96,96" fill="#EF476F" />
      <rect x="216" y="128" width="34" height="80" fill="#7C6CF0" rx="3" />
      <polygon points="216,128 250,128 233,102" fill="#4A3AA8" />
      <polygon points="228,90 228,102 242,96" fill="#3FA9E8" />
      <rect x="132" y="96" width="46" height="112" fill="#4A6FE0" rx="3" />
      <polygon points="132,96 178,96 155,64" fill="#31257A" />
      <polygon points="150,52 150,64 164,58" fill="#FFC145" />
      <rect x="82" y="150" width="10" height="14" fill="#FFE8A3" rx="2" />
      <rect x="228" y="150" width="10" height="14" fill="#FFE8A3" rx="2" />
      <rect x="148" y="130" width="14" height="18" fill="#FFE8A3" rx="2" />
      <path d="M148 208 v-26 a10 10 0 0 1 20 0 v26 z" fill="#31257A" />
    </svg>
  );
}
