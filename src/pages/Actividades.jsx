import PageTitleBar from "../components/PageTitleBar";
import { H2, P } from "../components/Typography";
import { FESTIVIDADES, ACTIVIDADES_DIARIAS } from "../data/content";
import { IMAGES } from "../data/images";
import { C } from "../data/theme";

export default function Actividades() {
  return (
    <>
      <PageTitleBar bg={C.purple}>ACTIVIDADES</PageTitleBar>

      <section style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 10px", textAlign: "center" }}>
        <H2 center>ACTIVIDADES</H2>
        <P center>
          Dentro de las actividades de reino Infantil, podemos encontrar las celebraciones de las
          fechas importantes del año, los cumpleaños y actividades que realizamos en el día a día.
        </P>
      </section>

      <section className="ri-2col" style={{ maxWidth: 1080, margin: "0 auto", padding: "30px 24px", display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 40 }}>
        <div>
          <H2>FESTIVIDADES</H2>
          <P>Dentro de las festividades que celebramos en guardería encontramos</P>
          <ul style={{ paddingLeft: 20, margin: 0 }}>
            {FESTIVIDADES.map(([mes, desc]) => (
              <li key={mes} style={{ fontSize: 14, lineHeight: 2, color: C.body }}>
                <strong style={{ color: C.ink }}>{mes}:</strong> {desc}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <img src={IMAGES.festividad1} alt="Festividad" style={{ width: "100%", borderRadius: 16, boxShadow: "0 10px 22px rgba(0,0,0,0.12)" }} />
          <img src={IMAGES.festividad2} alt="Festividad" style={{ width: "100%", borderRadius: 16, boxShadow: "0 10px 22px rgba(0,0,0,0.12)" }} />
        </div>
      </section>

      <section className="ri-2col" style={{ maxWidth: 1080, margin: "0 auto", padding: "30px 24px", display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 40, alignItems: "center" }}>
        <img src={IMAGES.cumpleanos} alt="Cumpleaños" style={{ width: "100%", borderRadius: 16, boxShadow: "0 10px 22px rgba(0,0,0,0.12)" }} />
        <div>
          <H2>CUMPLEAÑOS</H2>
          <P>
            Dentro de los cumpleaños que celebramos encontramos, cumpleaños de las educadoras, los
            cumpleaños de los menores y también celebramos el cumpleaños de nuestra comunidad
            guardería reino Infantil.
          </P>
        </div>
      </section>

      <section style={{ maxWidth: 760, margin: "0 auto", padding: "30px 24px 60px" }}>
        <H2 center>ACTIVIDADES</H2>
        <P center>Dentro de las actividades realizadas en guardería son las siguientes:</P>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          {ACTIVIDADES_DIARIAS.map((a, i) => (
            <li key={i} style={{ fontSize: 15, lineHeight: 1.9, color: C.body, marginBottom: 10 }}>{a}</li>
          ))}
        </ul>
      </section>

      <style>{`@media (max-width: 760px){ .ri-2col { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
