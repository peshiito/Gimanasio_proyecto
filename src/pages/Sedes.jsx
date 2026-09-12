import { Link } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import { sedes } from "../content/siteContent";
import { MapPinIcon, ArrowRightIcon } from "../components/icons/Icons";
import useSeo from "../hooks/useSeo";

export default function Sedes() {
  useSeo({
    title: "Sedes | gimnasio.",
    description: "3 sedes en Buenos Aires — Centro, Zona Norte y Zona Sur. Encontrá la más cercana y su equipamiento.",
  });

  return (
    <>
      <header className="page-hero container">
        <span className="eyebrow">Sedes</span>
        <h1>3 sedes, cada una con lo suyo</h1>
        <p>
          No todas tienen el mismo equipamiento — por eso antes de anotarte vale la pena ver qué hay en la sede que
          te queda más cerca.
        </p>
      </header>

      <section className="section">
        <div className="container grid grid-3">
          {sedes.map((s, i) => (
            <Reveal as="div" delay={i * 70} key={s.slug}>
              <Link to={`/sedes/${s.slug}`} className="card">
                <MapPinIcon className="feature-icon" size={26} />
                <h3>{s.name}</h3>
                <p>{s.tagline}</p>
                <p className="mono" style={{ fontSize: "0.82rem", color: "var(--ink-faint)" }}>
                  {s.address}
                </p>
                <span className="link-arrow">
                  Ver sede <ArrowRightIcon size={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
