import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { plans, waLink } from "../content/siteContent";
import { CheckIcon, WhatsAppIcon } from "../components/icons/Icons";
import plansHero from "../assets/planes.jpg";
import useSeo from "../hooks/useSeo";
import "./Plans.css";

export default function Plans() {
  useSeo({
    title: "Planes y precios | gimnasio.",
    description: "Básico, Full o Elite. Elegí el plan que se ajusta a tu nivel de compromiso y consultá por WhatsApp.",
  });

  return (
    <>
      <header className="photo-hero" style={{ backgroundImage: `url(${plansHero})`, minHeight: "34vh" }}>
        <div className="photo-hero__scrim" aria-hidden="true" />
        <div className="container photo-hero__content">
          <span className="eyebrow">{plans.eyebrow}</span>
          <h1>{plans.title}</h1>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="grid grid-3 pricing-grid">
            {plans.tiers.map((tier, i) => (
              <Reveal
                as="article"
                delay={i * 70}
                className={`card pricing-card${tier.highlight ? " pricing-card--highlight" : ""}`}
                key={tier.name}
              >
                {tier.highlight && <span className="badge pricing-card__flag">Más elegido</span>}
                <h3>{tier.name}</h3>
                <p className="pricing-card__desc">{tier.description}</p>
                <div className="pricing-card__price">
                  <span className="mono">{tier.price}</span>
                  <span className="pricing-card__period">{tier.period}</span>
                </div>
                <ul className="pricing-card__features">
                  {tier.features.map((f) => (
                    <li key={f}>
                      <CheckIcon size={16} /> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href={waLink(`Hola! Quiero consultar por el plan ${tier.name}.`)}
                  variant={tier.highlight ? "primary" : "secondary"}
                  className="btn--block"
                  icon={WhatsAppIcon}
                >
                  {plans.cta.label}
                </Button>
              </Reveal>
            ))}
          </div>

          <p className="pricing-note">{plans.note}</p>
        </div>
      </section>
    </>
  );
}
