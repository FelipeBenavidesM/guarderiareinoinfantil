import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import BannerDecor from "../components/BannerDecor";
import CastleArt from "../components/CastleArt";
import BubbleText from "../components/BubbleText";
import WaveDivider from "../components/WaveDivider";
import { WhatsAppPanel } from "../components/WhatsAppButton";
import { H2, H4, P } from "../components/Typography";
import { CONTACT_INFO } from "../data/content";
import { IMAGES } from "../data/images";
import { C } from "../data/theme";

const CARDS = [
  { to: "/actividades", title: "Actividades", icon: "✂️", color: C.pink, link: "Leer Más .." },
  { to: "/espacios", title: "Espacios", icon: "🏠", color: C.green, link: "Leer Más …" },
  { to: "/valores", title: "Servicio y Valores", icon: "💲", color: C.skyIcon, link: "Leer Más …" },
  { to: "/contacto", title: "Contacto", icon: "📅", color: C.indigo, link: "Leer Más …" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", background: `linear-gradient(135deg, ${C.tealStart}, ${C.blueEnd})`, overflow: "hidden" }}>
        <BannerDecor />
        <div className="ri-hero-grid" style={{ position: "relative", maxWidth: 1140, margin: "0 auto", padding: "50px 20px 0", display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20, alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <BubbleText text="REINO INFANTIL" />
            <p className="ri-display" style={{ fontSize: 30, color: "#E8503F", margin: "10px 0 0" }}>GUARDERIA</p>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <CastleArt />
          </div>
        </div>
        <WaveDivider />
        <style>{`@media (max-width: 820px){ .ri-hero-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* 4 TARJETAS */}
      <section style={{ maxWidth: 1140, margin: "-30px auto 0", padding: "0 24px 50px", position: "relative", zIndex: 5 }}>
        <div className="ri-cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22, alignItems: "start" }}>
          {CARDS.map((c) => (
            <div
              key={c.to}
              className="ri-card"
              style={{ backgroundColor: C.white, borderRadius: 18, padding: "28px 20px", textAlign: "center", boxShadow: "0 10px 26px rgba(0,0,0,0.10)" }}
            >
              <div
                style={{
                  width: 56, height: 56, borderRadius: "50%", backgroundColor: c.color,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 14px",
                }}
              >
                {c.icon}
              </div>
              <p className="ri-display" style={{ fontSize: 16, color: "#222", marginBottom: 6 }}>{c.title}</p>
              <Link to={c.to} style={{ color: c.color, fontSize: 13, textDecoration: "none" }}>{c.link}</Link>
            </div>
          ))}
        </div>
        <style>{`
          .ri-card { transition: transform 0.22s ease, box-shadow 0.22s ease; cursor: pointer; }
          .ri-card:hover, .ri-card:focus-within { transform: translateY(-8px); box-shadow: 0 18px 34px rgba(0,0,0,0.16); }
          @media (max-width: 900px){ .ri-cards-grid { grid-template-columns: repeat(2, 1fr); } }
          @media (max-width: 480px){ .ri-cards-grid { grid-template-columns: 1fr; } }
        `}</style>
      </section>

      {/* QUIENES SOMOS */}
      <section style={{ backgroundColor: C.white, padding: "10px 24px 50px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <H2 center>Quienes Somos</H2>
          <P center>
            Guardería Reino Infantil es un centro privado de cuidados y entretención del menor, lleva
            trabajando más de cuatro años con niños de 6 meses a 8 años de edad. Contamos con tres
            tías totalmente capacitadas para el cuidado de los niños.
          </P>
        </div>
      </section>

      {/* NUESTRA COMUNIDAD */}
      <section style={{ backgroundColor: C.white, padding: "10px 24px 50px" }}>
        <div className="ri-comunidad-grid" style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <H2>Nuestra Comunidad</H2>
            <P>
              Nuestra misión es brindar un servicio de calidad, donde los niños reciban un afecto de
              hogar. Motivar el desarrollo de cada pequeño como personitas independientes dentro de un
              ambiente de amor y seguridad.
            </P>
            <P>
              Nuestra visión es convertirnos en un centro de cuidados y entretención mas elegido por
              las familias. Queremos ser un centro donde todos los niños puedan ser felices, sentirse
              seguros, respetados y amados.
            </P>
            <P>
              Queremos que los niños puedan jugar, aprender, investigar, soñar, ser muy felices y sobre
              todo que se respeten con todas sus diferencias.
            </P>
          </div>
          <img src={IMAGES.comunidad} alt="Comunidad" style={{ width: "100%", borderRadius: 20, boxShadow: "0 14px 30px rgba(0,0,0,0.15)" }} />
        </div>
        <style>{`@media (max-width: 800px){ .ri-comunidad-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* CONTACTO + WHATSAPP */}
      <section style={{ background: `linear-gradient(135deg, ${C.teal}, ${C.blueEnd})`, position: "relative", overflow: "hidden" }}>
        <BannerDecor />
        <div className="ri-contact-grid" style={{ position: "relative", maxWidth: 1080, margin: "0 auto", padding: "50px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <H4>Contacto</H4>
            <p style={{ color: "#fff", fontSize: 14, display: "flex", gap: 8, marginBottom: 8 }}>
              <MapPin size={16} style={{ flexShrink: 0, marginTop: 3 }} /> {CONTACT_INFO.address}
            </p>
            <p style={{ color: "#fff", fontSize: 14, display: "flex", gap: 8, marginBottom: 8 }}>
              <Phone size={16} /> {CONTACT_INFO.phone}
            </p>
            <p style={{ color: "#fff", fontSize: 14, display: "flex", gap: 8, marginBottom: 16 }}>
              <Mail size={16} /> {CONTACT_INFO.email}
            </p>
            <Link
              to="/contacto"
              className="ri-display"
              style={{ display: "inline-block", backgroundColor: C.coral, color: "#fff", borderRadius: 999, padding: "12px 26px", fontSize: 13, textDecoration: "none" }}
            >
              VER MAS DETALLE
            </Link>
          </div>
          <WhatsAppPanel light />
        </div>
        <style>{`@media (max-width: 800px){ .ri-contact-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>
    </>
  );
}
