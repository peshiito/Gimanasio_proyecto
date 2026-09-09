import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { contact, sedes, waLink } from "../content/siteContent";
import { WhatsAppIcon, InstagramIcon, FacebookIcon, TikTokIcon, MapPinIcon, ClockIcon } from "../components/icons/Icons";
import contactoHero from "../assets/contacto.jpg";

export default function Contact() {
  return (
    <>
      <header className="photo-hero" style={{ backgroundImage: `url(${contactoHero})`, minHeight: "38vh" }}>
        <div className="photo-hero__scrim" aria-hidden="true" />
        <div className="container photo-hero__content">
          <span className="eyebrow">Contacto</span>
          <h1>Hablemos por WhatsApp</h1>
          <p>Es la vía más rápida para consultar planes, horarios o coordinar tu evaluación física gratuita.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <Reveal as="div" className="cta-banner" style={{ marginBottom: "3rem" }}>
            <h2>{contact.whatsapp.displayNumber}</h2>
            <p>Respondemos todos los días dentro del horario de recepción.</p>
            <Button href={waLink()} icon={WhatsAppIcon}>
              Escribinos ahora
            </Button>
          </Reveal>

          <div className="grid grid-3">
            <Reveal as="div" className="card">
              <ClockIcon className="feature-icon" size={26} />
              <h3>Recepción</h3>
              {contact.reception.map((r) => (
                <p key={r.days}>
                  {r.days}: {r.hours}
                </p>
              ))}
            </Reveal>

            <Reveal as="div" className="card" delay={70}>
              <InstagramIcon className="feature-icon" size={26} />
              <h3>Redes</h3>
              <p>
                <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram {contact.instagram.handle}
                </a>
              </p>
              <p>
                <a href={contact.facebook.url} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </p>
              <p>
                <a href={contact.tiktok.url} target="_blank" rel="noopener noreferrer">
                  TikTok {contact.tiktok.handle}
                </a>
              </p>
            </Reveal>

            <Reveal as="div" className="card" delay={140}>
              <FacebookIcon className="feature-icon" size={26} />
              <h3>Email</h3>
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Sedes</span>
            <h2>Encontrá la más cercana</h2>
          </Reveal>
          <div className="grid grid-3">
            {sedes.map((s, i) => (
              <Reveal as="div" className="card" delay={i * 60} key={s.slug}>
                <MapPinIcon className="feature-icon" size={24} />
                <h3>{s.name}</h3>
                <p>{s.address}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="social-row">
            <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon size={22} />
            </a>
            <a href={contact.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon size={22} />
            </a>
            <a href={contact.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <TikTokIcon size={22} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
