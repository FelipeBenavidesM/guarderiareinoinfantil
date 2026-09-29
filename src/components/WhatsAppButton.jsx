import { MessageCircle } from "lucide-react";
import { C, WHATSAPP_LINK, WHATSAPP_NUMBER_DISPLAY } from "../data/theme";

// Botón flotante fijo, visible en las 5 páginas.
export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      style={{
        position: "fixed",
        bottom: 22,
        right: 22,
        zIndex: 100,
        width: 58,
        height: 58,
        borderRadius: "50%",
        backgroundColor: C.whatsapp,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 18px rgba(0,0,0,0.28)",
      }}
    >
      <MessageCircle color="#fff" size={28} />
    </a>
  );
}

// Panel grande que reemplaza al antiguo formulario de contacto,
// usado en Home y en Contacto.
export function WhatsAppPanel({ light = false }) {
  return (
    <div style={{ textAlign: "center", padding: "10px 10px 4px" }}>
      <p
        className="ri-body"
        style={{
          color: light ? "#fff" : C.ink,
          fontSize: 15,
          marginBottom: 16,
        }}
      >
        Escríbenos directo por WhatsApp y te respondemos inmediatamente.
      </p>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="ri-display"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: C.whatsapp,
          color: "#fff",
          padding: "14px 30px",
          borderRadius: 999,
          textDecoration: "none",
          fontSize: 16,
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <MessageCircle size={22} /> Escríbenos por WhatsApp
      </a>
      <p
        style={{
          marginTop: 12,
          fontSize: 13,
          color: light ? "rgba(255,255,255,0.9)" : C.body,
        }}
      >
        {WHATSAPP_NUMBER_DISPLAY}
      </p>
    </div>
  );
}
