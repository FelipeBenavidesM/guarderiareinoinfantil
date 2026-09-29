import { C } from "../data/theme";

export function H2({ children, center = false }) {
  return (
    <h2
      className="ri-display"
      style={{ fontSize: 24, color: C.ink, marginBottom: 14, textAlign: center ? "center" : "left" }}
    >
      {children}
    </h2>
  );
}

export function H4({ children }) {
  return (
    <h4 className="ri-display" style={{ fontSize: 16, color: C.ink, marginBottom: 8 }}>
      {children}
    </h4>
  );
}

export function P({ children, center = false }) {
  return (
    <p style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 12, color: C.body, textAlign: center ? "center" : "left" }}>
      {children}
    </p>
  );
}
