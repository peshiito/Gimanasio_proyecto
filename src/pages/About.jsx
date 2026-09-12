import Reveal from "../components/ui/Reveal";
import useSeo from "../hooks/useSeo";
import { about } from "../content/siteContent";
import nosotrosHero from "../assets/nosotros-1.jpg";
import nosotrosSupport from "../assets/nosotros-2.jpg";

export default function About() {
  useSeo({
    title: "Nosotros | gimnasio.",
    description: "Conocé la historia de gimnasio., nuestros pilares y cómo acompañamos tu progreso en 3 sedes de Buenos Aires.",
  });

  return (
    <>
      <header className="photo-hero" style={{ backgroundImage: `url(${nosotrosHero})` }}>
        <div className="photo-hero__scrim" aria-hidden="true" />
        <div className="container photo-hero__content">
          <span className="eyebrow">{about.eyebrow}</span>
          <h1>{about.title}</h1>
        </div>
      </header>

      <section className="section">
        <div className="container">
          {about.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} style={{ color: "var(--ink-muted)", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: "70ch", marginBottom: "1rem" }}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container grid grid-2" style={{ alignItems: "center" }}>
          <Reveal className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Nuestra historia</span>
            <h2>Cómo llegamos hasta acá</h2>
            <div className="timeline" style={{ marginTop: "2rem" }}>
              {about.timeline.map((item, i) => (
                <Reveal as="div" className="timeline__item" delay={i * 70} key={item.year}>
                  <span className="timeline__year">{item.year}</span>
                  <p className="timeline__milestone">{item.milestone}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="support-image">
            <img src={nosotrosSupport} alt="Socio entrenando en gimnasio." loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Nuestros pilares</span>
            <h2>Lo que no negociamos</h2>
          </Reveal>

          <div className="grid grid-2">
            {about.pillars.map((pillar, i) => (
              <Reveal as="article" className="card" delay={i * 70} key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
