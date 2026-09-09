import Reveal from "../components/ui/Reveal";
import CountUp from "../components/ui/CountUp";
import { results } from "../content/siteContent";

export default function Results() {
  return (
    <>
      <header className="page-hero container">
        <span className="eyebrow">{results.eyebrow}</span>
        <h1>{results.title}</h1>
      </header>

      <section className="section">
        <div className="container grid grid-3">
          {results.aggregateStats.map((s, i) => (
            <Reveal as="div" className="stat" delay={i * 80} key={s.label}>
              <span className="stat__value">
                <CountUp value={s.value} />
              </span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container grid grid-3">
          {results.testimonials.map((t, i) => (
            <Reveal as="article" className="card" delay={(i % 3) * 70} key={t.name}>
              <p>“{t.quote}”</p>
              <h3 style={{ fontSize: "1rem", marginTop: "1.2rem" }}>{t.name}</h3>
              <span className="mono" style={{ fontSize: "0.8rem", color: "var(--ink-faint)" }}>
                {t.meta}
              </span>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
