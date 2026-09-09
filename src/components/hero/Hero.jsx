import { useEffect, useRef } from "react";
import { Typewriter } from "react-simple-typewriter";
import { hero, waLink } from "../../content/siteContent";
import Button from "../ui/Button";
import { WhatsAppIcon, ChevronDownIcon } from "../icons/Icons";
import "./Hero.css";

// El contenido del hero se "desarma" (fade + leve escala/traslado) a medida
// que se hace scroll, para que dé paso a la información de abajo. Se muta el
// estilo directo sobre el DOM (sin setState) para no re-renderizar el
// Typewriter en cada frame de scroll. Se respeta prefers-reduced-motion.
function useDisassembleOnScroll(sectionRef, contentRef) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return undefined;

    let ticking = false;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const distance = Math.max(rect.height * 0.65, 1);
      const p = Math.min(Math.max(-rect.top / distance, 0), 1);
      content.style.opacity = String(1 - p);
      content.style.transform = `translateY(${p * -50}px) scale(${1 - p * 0.06})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionRef, contentRef]);
}

const Hero = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  useDisassembleOnScroll(sectionRef, contentRef);

  return (
    <section className="HeroContainer" ref={sectionRef}>
      <video className="HeroVideo" autoPlay muted loop playsInline poster="/video/hero-bg-poster.jpg">
        <source src="/video/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="HeroScrim" aria-hidden="true" />

      <div className="Info" ref={contentRef}>
        <span className="eyebrow">{hero.eyebrow}</span>

        <h1 className="main-title">{hero.title}</h1>

        <h2 className="typewriter-container">
          <span className="purple-accent">
            <Typewriter
              words={hero.rotatingPhrases}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

        <p className="description">{hero.description}</p>

        <div className="ButtonsGroup">
          <Button href={waLink()} icon={WhatsAppIcon}>
            {hero.primaryCta.label}
          </Button>
          <Button variant="secondary" to={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      <span className="ScrollCue">
        Desliza <ChevronDownIcon size={18} />
      </span>
    </section>
  );
};

export default Hero;
