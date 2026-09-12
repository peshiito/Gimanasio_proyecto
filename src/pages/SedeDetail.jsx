import { useParams, Link, Navigate } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { sedes, disciplines, trainers, schedule, waLink } from "../content/siteContent";
import { WhatsAppIcon, CheckIcon, CarIcon, ClockIcon } from "../components/icons/Icons";
import useSeo from "../hooks/useSeo";

export default function SedeDetail() {
  const { slug } = useParams();
  const sede = sedes.find((s) => s.slug === slug);

  useSeo({
    title: sede ? `${sede.name} | gimnasio.` : "Sedes | gimnasio.",
    description: sede ? `${sede.tagline} ${sede.address}.` : undefined,
  });

  if (!sede) return <Navigate to="/sedes" replace />;

  const sedeDisciplines = disciplines.filter((d) => sede.disciplinesSlugs.includes(d.slug));
  const sedeTrainers = trainers.filter((t) => t.sedeSlug === sede.slug);

  return (
    <>
      <header className="page-hero container">
        <Link to="/sedes" className="eyebrow">
          ← Sedes
        </Link>
        <h1>{sede.name}</h1>
        <p>{sede.tagline}</p>
        <p className="mono" style={{ color: "var(--accent)", marginTop: "0.8rem" }}>
          {sede.address}
        </p>
      </header>

      <section className="section">
        <div className="container grid grid-3">
          <Reveal as="div" className="card">
            <ClockIcon className="feature-icon" size={26} />
            <h3>Horario</h3>
            {sede.hours.map((h) => (
              <p key={h.days}>
                {h.days}: {h.hours}
              </p>
            ))}
          </Reveal>
          <Reveal as="div" className="card" delay={60}>
            <CarIcon className="feature-icon" size={26} />
            <h3>Estacionamiento</h3>
            <p>{sede.parking}</p>
          </Reveal>
          <Reveal as="div" className="card" delay={120}>
            <CheckIcon className="feature-icon" size={26} />
            <h3>Datos rápidos</h3>
            <p>{sede.size} · Abierta desde {sede.openedYear}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Destacados</span>
            <h2>Lo que tiene esta sede</h2>
          </Reveal>
          <ul className="checklist">
            {sede.highlights.map((h) => (
              <li key={h}>
                <CheckIcon size={18} /> {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Disciplinas</span>
            <h2>Disponibles en {sede.name}</h2>
          </Reveal>
          <div className="grid grid-4">
            {sedeDisciplines.map((d, i) => (
              <Reveal as="div" delay={i * 40} key={d.slug}>
                <Link to={`/disciplinas/${d.slug}`} className="card" style={{ padding: "1.2rem" }}>
                  <span style={{ fontWeight: 600 }}>{d.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {sede.slug === "sede-centro" ? (
        <section className="section">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Horarios</span>
              <h2>Grilla semanal de clases</h2>
            </Reveal>
            <Reveal as="div" className="table-wrap">
              <table className="schedule">
                <thead>
                  <tr>
                    <th>Hora</th>
                    <th>Lun</th>
                    <th>Mar</th>
                    <th>Mié</th>
                    <th>Jue</th>
                    <th>Vie</th>
                    <th>Sáb</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.classes.map((row) => (
                    <tr key={row.time}>
                      <td>{row.time}</td>
                      <td>{row.monday}</td>
                      <td>{row.tuesday}</td>
                      <td>{row.wednesday}</td>
                      <td>{row.thursday}</td>
                      <td>{row.friday}</td>
                      <td>{row.saturday}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="section">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Horarios</span>
              <h2>Grilla de clases de {sede.name}</h2>
              <p>La grilla de esta sede varía según demanda — consultala directo por WhatsApp y te la pasamos actualizada.</p>
            </Reveal>
          </div>
        </section>
      )}

      {sedeTrainers.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Equipo en esta sede</span>
              <h2>Entrenadores</h2>
            </Reveal>
            <div className="grid grid-3">
              {sedeTrainers.map((t, i) => (
                <Reveal as="article" className="card" delay={i * 60} key={t.name}>
                  <h3>{t.name}</h3>
                  <p>{t.role}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <Reveal as="div" className="cta-banner">
            <h2>¿Empezamos en {sede.name}?</h2>
            <p>Escribinos y coordinamos tu evaluación física gratuita en esta sede.</p>
            <Button href={waLink(`Hola! Quiero información sobre ${sede.name}.`)} icon={WhatsAppIcon}>
              Consultar por WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
