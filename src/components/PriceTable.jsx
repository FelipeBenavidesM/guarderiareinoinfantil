import { C } from "../data/theme";

// columns: [{ title, price, desc: string[], bulleted? }]
export default function PriceTable({ columns }) {
  return (
    <div
      className="ri-price-table"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
        border: `1px solid ${C.border}`,
        borderRadius: 6,
        overflow: "hidden",
        marginBottom: 30,
      }}
    >
      {columns.map((c, i) => (
        <div key={c.title} style={{ borderLeft: i > 0 ? `1px solid ${C.border}` : "none" }}>
          <div className="ri-display" style={{ backgroundColor: C.grayHeader, color: "#fff", textAlign: "center", padding: "10px 6px", fontSize: 14 }}>
            {c.title}
          </div>
          <div style={{ textAlign: "center", padding: "18px 8px", borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontSize: 15, color: C.blue, verticalAlign: "top" }}>$</span>
            <span className="ri-display" style={{ fontSize: 28, color: C.blue }}>{c.price}</span>
          </div>
          <div style={{ padding: "14px 16px" }}>
            {c.bulleted ? (
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {c.desc.map((d, j) => (
                  <li key={j} style={{ fontSize: 13, color: C.body, lineHeight: 1.8 }}>{d}</li>
                ))}
              </ul>
            ) : (
              c.desc.map((d, j) => (
                <p key={j} style={{ fontSize: 13, color: C.body, lineHeight: 1.8, margin: "0 0 8px", textAlign: "center" }}>{d}</p>
              ))
            )}
          </div>
        </div>
      ))}
      <style>{`@media (max-width: 700px){ .ri-price-table { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
