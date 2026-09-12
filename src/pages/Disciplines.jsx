import { Link } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import { disciplines } from "../content/siteContent";
import { DumbbellIcon, FlameIcon, HeartPulseIcon, SaladIcon, ShieldIcon, StarIcon, ArrowRightIcon } from "../components/icons/Icons";
import disciplinasHero from "../assets/nosotros-2.jpg";
import useSeo from "../hooks/useSeo";
import "./Disciplines.css";

const iconMap = {
  musculacion: DumbbellIcon,
  funcional: FlameIcon,
  crossfit: FlameIcon,
  spinning: HeartPulseIcon,
  yoga: HeartPulseIcon,
  boxeo: FlameIcon,
  pilates: StarIcon,
  personalizado: DumbbellIcon,
  nutricion: SaladIcon,
  recuperacion: ShieldIcon,
};

export default function Disciplines() {
  useSeo({
    title: "Disciplinas | gimnasio.",
    description: "Musculación, funcional, CrossFit, spinning, yoga, boxeo, pilates y más. Elegí tu disciplina y encontrá en qué sede está disponible.",
  });

  return (
    <>
      <header className="photo-hero" style={{ backgroundImage: `url(${disciplinasHero})`, minHeight: "40vh" }}>
        <div className="photo-hero__scrim" aria-hidden="true" />
        <div className="container photo-hero__content">
          <span className="eyebrow">Disciplinas</span>
          <h1>10 formas de entrenar bajo un mismo techo</h1>
          <p>
            Desde la sala de pesas hasta el ring de boxeo. Elegí una disciplina para ver duración de clase, cupo y en
            qué sedes está disponible.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container grid grid-3">
          {disciplines.map((d, i) => {
            const Icon = iconMap[d.slug] ?? DumbbellIcon;
            return (
              <Reveal as="div" delay={(i % 3) * 60} key={d.slug}>
                <Link to={`/disciplinas/${d.slug}`} className="card discipline-card">
                  <Icon size={28} className="feature-icon" />
                  <span className="badge">{d.level}</span>
                  <h3>{d.name}</h3>
                  <p>{d.description}</p>
                  <span className="link-arrow">
                    Ver detalle <ArrowRightIcon size={16} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
