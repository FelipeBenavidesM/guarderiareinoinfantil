import BannerDecor from "../components/BannerDecor";
import CastleArt from "../components/CastleArt";
import MiniCastle from "../components/MiniCastle";
import { WhatsAppPanel } from "../components/WhatsAppButton";
import { C } from "../data/theme";

export default function ComingSoon() {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        background: `linear-gradient(135deg, ${C.tealStart}, ${C.blueEnd})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        textAlign: "center",
      }}
    >
      <BannerDecor />

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
        <span className="ri-display" style={{ color: "#fff", fontWeight: 700, fontSize: 22 }}>REINO</span>
        <MiniCastle size={30} />
        <span className="ri-display" style={{ color: "#fff", fontWeight: 700, fontSize: 22 }}>INFANTIL</span>
      </div>

      <div style={{ position: "relative", width: "100%", maxWidth: 320, marginBottom: 10 }}>
        <CastleArt />
      </div>

      <h1 className="ri-display" style={{ position: "relative", color: "#fff", fontSize: 30, margin: "10px 0 12px", maxWidth: 520 }}>
        ¡Estamos preparando nuestro reino!
      </h1>
      <p style={{ position: "relative", color: "rgba(255,255,255,0.92)", fontSize: 16, lineHeight: 1.6, maxWidth: 420, marginBottom: 28 }}>
        Muy pronto vas a poder conocer todos nuestros espacios, actividades y valores acá mismo.
        Mientras tanto, escribinos directo:
      </p>

      <div style={{ position: "relative", backgroundColor: "rgba(255,255,255,0.14)", borderRadius: 20, padding: "18px 20px", maxWidth: 360, width: "100%" }}>
        <WhatsAppPanel light />
      </div>
    </div>
  );
}
