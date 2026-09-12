import { Link } from "react-router-dom";
import Hero from "../components/hero/Hero";
import Marquee from "../components/ui/Marquee";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import CountUp from "../components/ui/CountUp";
import { ArrowRightIcon, WhatsAppIcon } from "../components/icons/Icons";
import useSeo from "../hooks/useSeo";
import { marquee, howItWorks, hero, results, finalCta, waLink } from "../content/siteContent";
import comofuncionaSupport from "../assets/comofunciona-support.jpg";
import nosotrosImg from "../assets/nosotros-1.jpg";
import disciplinasImg from "../assets/disciplinas/crossfit.jpg";
import sedesImg from "../assets/sedes-card.jpg";
import planesImg from "../assets/planes.jpg";
import resultadosImg from "../assets/resultados-card.jpg";
import "./Home.css";

const previewImages = {
  "/nosotros": nosotrosImg,
  "/disciplinas": disciplinasImg,
  "/sedes": sedesImg,
  "/planes": planesImg,
  "/resultados": resultadosImg,
};

export default function Home() {
  useSeo({
    title: "gimnasio. — Musculación, CrossFit, Yoga y más en Buenos Aires",
    description:
      "Gimnasio con 3 sedes en Buenos Aires: musculación, funcional, CrossFit, spinning, yoga, boxeo, pilates y nutrición deportiva. Escribinos por WhatsApp y arrancá con tu evaluación física gratuita.",
  });

  return (
    <>
      <Hero />

      {/* Los números "se arman" acá, justo cuando el hero terminó de desarmarse. */}
      <div className="stats-strip">
        <div className="container stats-strip__row">
          {hero.stats.map((stat, i) => (
            <Reveal as="div" className="stat" delay={i * 70} key={stat.label}>
              <span className="stat__value">
                <CountUp value={stat.value} />
              </span>
              <span className="stat__label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>

      <Marquee items={marquee} />

      <section className="section">
        <div className="container how-it-works">
          <div>
            <Reveal className="section-head">
              <span className="eyebrow">{howItWorks.eyebrow}</span>
              <h2>{howItWorks.title}</h2>
            </Reveal>

            <div className="steps">
              {howItWorks.steps.map((step, i) => (
                <Reveal as="div" className="steps__item" key={step.step} delay={i * 80}>
                  <span className="steps__number mono">0{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120} className="how-it-works__image support-image">
            <img src={comofuncionaSupport} alt="Coach acompañando a un socio en su entrenamiento." loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Explorá</span>
            <h2>Todo lo que necesitás saber, en un click</h2>
          </Reveal>

          <div className="grid grid-3">
            {hero.previews.map((item, i) => (
              <Reveal as="div" delay={i * 60} key={item.href}>
                <Link to={item.href} className="preview-card" style={{ backgroundImage: `url(${previewImages[item.href]})` }}>
                  <span className="preview-card__scrim" aria-hidden="true" />
                  <div className="preview-card__body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <ArrowRightIcon className="preview-card__arrow" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{results.eyebrow}</span>
            <h2>{results.title}</h2>
          </Reveal>

          <div className="grid grid-3 home-testimonials">
            {results.testimonials.slice(0, 3).map((t, i) => (
              <Reveal as="article" className="card" delay={i * 80} key={t.name}>
                <p>“{t.quote}”</p>
                <h3 style={{ marginTop: "1.2rem", fontSize: "1rem" }}>{t.name}</h3>
                <span className="mono" style={{ fontSize: "0.8rem", color: "var(--ink-faint)" }}>
                  {t.meta}
                </span>
              </Reveal>
            ))}
          </div>

          <Reveal className="home-testimonials__cta">
            <Button to="/resultados" variant="secondary" icon={ArrowRightIcon}>
              Ver todos los resultados
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal as="div" className="cta-banner">
            <h2>{finalCta.title}</h2>
            <p>{finalCta.description}</p>
            <Button href={waLink()} icon={WhatsAppIcon}>
              {finalCta.cta.label}
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
