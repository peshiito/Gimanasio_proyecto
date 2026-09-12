import { useParams, Link, Navigate } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { disciplines, sedes, waLink } from "../content/siteContent";
import { ClockIcon, UsersIcon, WhatsAppIcon, ArrowRightIcon } from "../components/icons/Icons";
import useSeo from "../hooks/useSeo";

const disciplineImages = import.meta.glob("../assets/disciplinas/*.jpg", { eager: true, import: "default" });

function imageFor(slug) {
  return disciplineImages[`../assets/disciplinas/${slug}.jpg`];
}

export default function DisciplineDetail() {
  const { slug } = useParams();
  const discipline = disciplines.find((d) => d.slug === slug);

  useSeo({
    title: discipline ? `${discipline.name} | gimnasio.` : "Disciplinas | gimnasio.",
    description: discipline?.description,
  });

  if (!discipline) return <Navigate to="/disciplinas" replace />;

  const availableSedes = sedes.filter((s) => discipline.availableAt.includes(s.slug));

  return (
    <>
      <header className="photo-hero" style={{ backgroundImage: `url(${imageFor(discipline.slug)})` }}>
        <div className="photo-hero__scrim" aria-hidden="true" />
        <div className="container photo-hero__content">
          <Link to="/disciplinas" className="eyebrow">
            ← Disciplinas
          </Link>
          <span className="badge" style={{ marginTop: "1rem" }}>
            {discipline.level}
          </span>
          <h1>{discipline.name}</h1>
          <p>{discipline.description}</p>
        </div>
      </header>

      <section className="section">
        <div className="container grid grid-3">
          <Reveal as="div" className="card">
            <ClockIcon className="feature-icon" size={26} />
            <h3>Duración</h3>
            <p>{discipline.duration}</p>
          </Reveal>
          <Reveal as="div" className="card" delay={60}>
            <UsersIcon className="feature-icon" size={26} />
            <h3>Cupo</h3>
            <p>{discipline.capacity}</p>
          </Reveal>
          <Reveal as="div" className="card" delay={120}>
            <ArrowRightIcon className="feature-icon" size={26} />
            <h3>Ideal para</h3>
            <p>{discipline.idealFor}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Dónde encontrarla</span>
            <h2>Disponible en {availableSedes.length === sedes.length ? "las 3 sedes" : `${availableSedes.length} de nuestras sedes`}</h2>
          </Reveal>

          <div className="grid grid-3">
            {availableSedes.map((s, i) => (
              <Reveal as="div" className="card" delay={i * 60} key={s.slug}>
                <h3>{s.name}</h3>
                <p>{s.address}</p>
                <Link to={`/sedes/${s.slug}`} className="link-arrow">
                  Ver sede <ArrowRightIcon size={16} />
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="home-testimonials__cta">
            <Button href={waLink(`Hola! Quiero sumarme a la disciplina de ${discipline.name}.`)} icon={WhatsAppIcon}>
              Consultar por WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
