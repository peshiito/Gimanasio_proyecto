import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { nav, brand, waLink } from "../../content/siteContent";
import Button from "../ui/Button";
import { MenuIcon, CloseIcon, WhatsAppIcon } from "../icons/Icons";
import LogoMark from "../icons/Logo";
import "./Header.css";

// Páginas que arrancan con una foto o video oscuro de fondo: ahí el header
// nace transparente (texto blanco) para que se vea la imagen detrás, y pasa
// a sólido apenas se scrollea un poco.
function hasDarkHero(pathname) {
  return pathname === "/" || pathname === "/nosotros" || pathname === "/planes" || pathname === "/contacto" || pathname.startsWith("/disciplinas");
}

// Puro: sólo sabe si ya se scrolleó pasado el umbral. No conoce rutas, así
// que su efecto únicamente suscribe el listener — nunca llama setState
// de forma síncrona dentro del propio efecto.
function useScrolledPast(threshold) {
  const [past, setPast] = useState(() => typeof window !== "undefined" && window.scrollY >= threshold);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY >= threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [threshold]);

  return past;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  const { pathname } = useLocation();
  const scrolledPast = useScrolledPast(80);
  const transparent = hasDarkHero(pathname) && !scrolledPast;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`header${transparent && !open ? " header--transparent" : ""}`}>
        <div className="header__bar">
          <Link to="/" className="header__logo" onClick={closeMenu}>
            <LogoMark size={24} />
            {brand.name}
          </Link>

          <nav className="header__nav" aria-label="Principal">
            {nav.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => `header__link${isActive ? " is-active" : ""}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            <Button href={waLink()} icon={WhatsAppIcon} className="header__cta">
              Escribinos
            </Button>
            <button
              type="button"
              className="header__toggle"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <div className={`header__drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav className="header__drawer-nav" aria-label="Principal (menú mobile)">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => `header__drawer-link${isActive ? " is-active" : ""}`}
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button href={waLink()} icon={WhatsAppIcon} className="btn--block" tabIndex={open ? 0 : -1} onClick={closeMenu}>
          Escribinos por WhatsApp
        </Button>
      </div>
    </>
  );
}
