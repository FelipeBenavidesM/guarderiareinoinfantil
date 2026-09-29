import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Actividades from "./pages/Actividades";
import Espacios from "./pages/Espacios";
import Valores from "./pages/Valores";
import Contacto from "./pages/Contacto";
import ComingSoon from "./pages/ComingSoon";
import { UNDER_CONSTRUCTION } from "./data/config";

export default function App() {
  if (UNDER_CONSTRUCTION) {
    // Ver src/data/config.js para apagar esto cuando el sitio esté listo.
    return <ComingSoon />;
  }

  return (
    <div style={{ backgroundColor: "#fff", minHeight: "100%" }}>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/actividades" element={<Actividades />} />
        <Route path="/espacios" element={<Espacios />} />
        <Route path="/valores" element={<Valores />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
