import PageTitleBar from "../components/PageTitleBar";
import PriceTable from "../components/PriceTable";
import { H2, P } from "../components/Typography";
import { PLANES_HORARIOS, PLANES_JORNADA, SERVICIOS } from "../data/content";
import { C } from "../data/theme";

export default function Valores() {
  return (
    <>
      <PageTitleBar bg={C.coral}>
        VALORES y<br />SERVICIOS
      </PageTitleBar>

      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "40px 24px 10px" }}>
        <H2>VALORES</H2>
        <P>
          Contamos con diferentes valores de acuerdo a sus necesidades y flexibilidad horaria. A continuación, le
          presentamos nuestros horarios y sus valores respectivos
        </P>

        <PriceTable columns={PLANES_HORARIOS} />
        <PriceTable columns={PLANES_JORNADA} />

        <H2>SERVICIOS</H2>
        <P>
          Facilitamos la opción a los apoderados a celebrar los cumpleaños de sus niños y también contamos con
          talleres y celebraciones para fechas importante del año, ambas actividades dentro del horario de
          guardería. A continuación, detallamos cada uno de estos servicios.
        </P>

        <PriceTable columns={SERVICIOS} />
      </section>
    </>
  );
}
