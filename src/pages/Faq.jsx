import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import Button from "../components/ui/Button";
import { faq, waLink } from "../content/siteContent";
import { WhatsAppIcon } from "../components/icons/Icons";

export default function Faq() {
  return (
    <>
      <header className="page-hero container">
        <span className="eyebrow">{faq.eyebrow}</span>
        <h1>{faq.title}</h1>
      </header>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <Reveal>
            <Accordion items={faq.items} />
          </Reveal>

          <div style={{ marginTop: "3rem", textAlign: "center" }}>
            <p style={{ color: "var(--ink-muted)", marginBottom: "1.2rem" }}>¿No encontraste tu respuesta?</p>
            <Button href={waLink("Hola! Tengo una consulta que no encontré en las preguntas frecuentes.")} icon={WhatsAppIcon}>
              Preguntanos por WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
