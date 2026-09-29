import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Search } from "lucide-react";
import { NAV } from "../data/content";
import { C } from "../data/theme";
import MiniCastle from "./MiniCastle";

export default function Header() {
  const [open, setOpen] = useState(false);

  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    fontSize: 15,
    color: isActive ? C.blue : "#333",
  });

  return (
    <header className="ri-body" style={{ backgroundColor: C.white, borderBottom: `1px solid ${C.border}` }}>
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link to="/" onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", gap: 6, textDecoration: "none" }}>
          <span className="ri-display" style={{ color: C.teal, fontWeight: 700, fontSize: 19 }}>REINO</span>
          <MiniCastle size={26} />
          <span className="ri-display" style={{ color: C.pink, fontWeight: 700, fontSize: 19 }}>INFANTIL</span>
        </Link>

        <nav className="ri-nav-desktop" style={{ display: "flex", alignItems: "center", gap: 26 }}>
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} style={linkStyle}>
              {item.label}
            </NavLink>
          ))}
          <Search size={16} color="#999" />
        </nav>

        <button
          className="ri-nav-toggle-btn"
          onClick={() => setOpen((v) => !v)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
          aria-label="Abrir menú"
        >
          {open ? <X color={C.ink} size={24} /> : <Menu color={C.ink} size={24} />}
        </button>
      </div>

      {open && (
        <div className="ri-mobile-menu" style={{ display: "flex", flexDirection: "column", padding: "0 24px 14px", gap: 4 }}>
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                textAlign: "left",
                textDecoration: "none",
                background: isActive ? "#F0F7FF" : "transparent",
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 15,
                color: isActive ? C.blue : "#333",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        .ri-nav-toggle-btn { display: none; }
        @media (max-width: 780px) {
          .ri-nav-desktop { display: none !important; }
          .ri-nav-toggle-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
