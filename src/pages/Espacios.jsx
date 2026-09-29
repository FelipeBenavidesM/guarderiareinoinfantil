import PageTitleBar from "../components/PageTitleBar";
import { H2, P } from "../components/Typography";
import { ESPACIOS_GALLERY_CAPTIONS } from "../data/content";
import { IMAGES } from "../data/images";
import { C } from "../data/theme";

const GALLERY = [
  IMAGES.espacio1, IMAGES.espacio2, IMAGES.espacio3, IMAGES.espacio4,
  IMAGES.espacio5, IMAGES.espacio6, IMAGES.espacio7, IMAGES.espacio8,
];

export default function Espacios() {
  return (
    <>
      <PageTitleBar bg={C.blue}>Espacios</PageTitleBar>

      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "40px 24px 10px" }}>
        <H2>ESPACIOS</H2>
        <P>Guardería Reino Infantil es propiedad única y exclusiva del cuidado del menor.</P>
        <P>Guardería consta de dos niveles, los cuales son los siguientes:</P>
        <P>
          <strong style={{ color: C.ink }}>Primer Nivel:</strong> Dos salas de juegos y un baño para niños, ambos
          espacios con cámaras y dos tías al cuidado y proteccion del menor.
        </P>
        <P>
          <strong style={{ color: C.ink }}>Segundo Nivel:</strong> Tres salas y un baño, una sala de lectura, otra
          sala de video y la ultima sala de estudios. Todas las salas cuentan con cámaras y una tia al cuidado y
          protección del menor.
        </P>
        <P>La conexión de ambos niveles es atraves de una escalera la cual cuenta con proteccion de menor en la subida y bajada de esta.</P>
      </section>

      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "20px 24px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 18 }}>
          {GALLERY.map((src, i) => (
            <div key={i}>
              <img
                src={src}
                alt={ESPACIOS_GALLERY_CAPTIONS[i]}
                style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 12, boxShadow: "0 6px 16px rgba(0,0,0,0.1)" }}
              />
              <p style={{ fontSize: 13, color: C.body, marginTop: 6 }}>{ESPACIOS_GALLERY_CAPTIONS[i]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
