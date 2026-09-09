import Reveal from "../components/ui/Reveal";
import { trainers, sedes } from "../content/siteContent";
import { InstagramIcon } from "../components/icons/Icons";
import "./Trainers.css";

export default function Trainers() {
  return (
    <>
      <header className="page-hero container">
        <span className="eyebrow">Entrenadores</span>
        <h1>El equipo detrás de cada rutina</h1>
        <p>Todos certificados, cada uno con su especialidad. Elegí a tu coach o dejá que te asignemos el ideal según tu objetivo.</p>
      </header>

      <section className="section">
        <div className="container grid grid-3">
          {trainers.map((t, i) => {
            const sede = sedes.find((s) => s.slug === t.sedeSlug);
            return (
              <Reveal as="article" className="card trainer-card" delay={(i % 3) * 70} key={t.name}>
                <span className="badge">{sede?.name}</span>
                <h3>{t.name}</h3>
                <p className="trainer-card__role">{t.role}</p>
                <p className="trainer-card__credentials">{t.credentials}</p>
                <p className="trainer-card__quote">“{t.quote}”</p>
                <a href={`https://instagram.com/${t.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  <InstagramIcon size={16} /> {t.instagram}
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
