import { MapPin, Phone, Mail } from "lucide-react";
import PageTitleBar from "../components/PageTitleBar";
import BannerDecor from "../components/BannerDecor";
import { WhatsAppPanel } from "../components/WhatsAppButton";
import { H2, H4, P } from "../components/Typography";
import { CONTACT_INFO, HORARIO_ESPECIAL, GOOGLE_MAPS_EMBED_SRC } from "../data/content";
import { C } from "../data/theme";

export default function Contacto() {
  return (
    <>
      <PageTitleBar bg={C.teal}>CONTACTOS</PageTitleBar>

      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "40px 24px 10px" }}>
        <H2>VISITENOS EN</H2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 30, marginTop: 20 }}>
          <div>
            <H4>Contacto</H4>
            <p style={{ fontSize: 14, color: C.body, display: "flex", gap: 8, marginBottom: 8 }}>
              <MapPin size={16} style={{ flexShrink: 0, marginTop: 3 }} /> {CONTACT_INFO.address}
            </p>
            <p style={{ fontSize: 14, color: C.body, display: "flex", gap: 8, marginBottom: 8 }}>
              <Phone size={16} /> {CONTACT_INFO.phone}
            </p>
            <p style={{ fontSize: 14, color: C.body, display: "flex", gap: 8 }}>
              <Mail size={16} /> {CONTACT_INFO.email}
            </p>
          </div>
          <div>
            <H4>Horario de trabajo</H4>
            <P>Lunes-Viernes: 7:30am – 7:00pm</P>
            <p style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 6 }}>Horario Especial de Guarderia:</p>
            {HORARIO_ESPECIAL.map((h) => (
              <P key={h}>{h}</P>
            ))}
          </div>
          <div>
            <H4>Agendar Visita</H4>
            <P>Favor de escribirnos por WhatsApp y coordinamos tu visita a nuestra guardería.</P>
            <P>Muchas Gracias!</P>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "20px 24px 50px" }}>
        <div style={{ borderRadius: 16, overflow: "hidden", height: 320, boxShadow: "0 8px 20px rgba(0,0,0,0.12)" }}>
          <iframe
            title="Ubicación Reino Infantil"
            src={GOOGLE_MAPS_EMBED_SRC}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>
      </section>

      <section style={{ background: `linear-gradient(135deg, ${C.teal}, ${C.blueEnd})`, position: "relative", overflow: "hidden" }}>
        <BannerDecor />
        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto", padding: "50px 24px", textAlign: "center" }}>
          <h2 className="ri-display" style={{ fontSize: 26, color: "#fff", marginBottom: 6 }}>CONTACTENOS</h2>
          <WhatsAppPanel light />
        </div>
      </section>
    </>
  );
}
