import { C } from "../data/theme";

export default function Footer() {
  return (
    <footer className="ri-body">
      <div
        style={{
          backgroundColor: C.teal,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <p style={{ fontSize: 12, color: "#fff", margin: 0 }}>
          Diseñado por Felipe Benavides – © {new Date().getFullYear()} Guardería Reino Infantil. Todos los derechos
          reservados
        </p>
        <span style={{ color: "#fff", fontSize: 15 }}>f</span>
      </div>
    </footer>
  );
}
