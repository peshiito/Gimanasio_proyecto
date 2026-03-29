import React from "react";
import { Typewriter } from "react-simple-typewriter";
// Cambia 'gym-dark-hero.jpg' por el nombre real de tu archivo en assets
import fondoHero from "../../assets/Hero.png";
import "./Hero.css";

const Hero = () => {
  const frases = [
    "Tu mejor versión es aquí",
    "El cambio empieza hoy",
    "Entrena tu cuerpo, gana tu vida",
    "Supera tus límites",
    "Invertir en tu salud es ganar vida",
  ];

  const heroStyle = {
    backgroundImage: `linear-gradient(to right, rgba(10, 10, 12, 0.9) 30%, rgba(10, 10, 12, 0.3)), url(${fondoHero})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
  };

  return (
    <section className="HeroContainer" style={heroStyle}>
      <div className="Info">
        <h1 className="main-title">Moldea tu cuerpo ideal</h1>

        <h2 className="typewriter-container">
          <span className="purple-accent">
            <Typewriter
              words={frases}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

        <p className="description">
          Transforma tu disciplina en resultados reales. Contamos con tecnología
          de punta y los mejores profesionales para acompañar tu proceso.
        </p>

        <div className="ButtonsGroup">
          <button className="btn-primary">Ver Planes</button>
          <button className="btn-secondary">Más Información</button>
        </div>

        <div className="StatsGrid">
          <div className="stat-card">
            <h4>Socios</h4>
            <p>+150</p>
          </div>
          <div className="stat-card">
            <h4>Máquinas</h4>
            <p>+100</p>
          </div>
          <div className="stat-card">
            <h4>Instructores</h4>
            <p>+50</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
