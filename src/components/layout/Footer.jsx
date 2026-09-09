import { Link } from "react-router-dom";
import { brand, contact, footer, waLink } from "../../content/siteContent";
import { InstagramIcon, FacebookIcon, TikTokIcon, WhatsAppIcon } from "../icons/Icons";
import LogoMark from "../icons/Logo";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <LogoMark size={24} />
            {brand.name}
          </Link>
          <p>{brand.tagline}</p>
          <div className="footer__social">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon size={20} />
            </a>
            <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={contact.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FacebookIcon size={20} />
            </a>
            <a href={contact.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <TikTokIcon size={20} />
            </a>
          </div>
        </div>

        {footer.columns.map((column) => (
          <div className="footer__column" key={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer__column">
          <h4>Contacto</h4>
          <ul>
            <li>{contact.email}</li>
            <li>{contact.whatsapp.displayNumber}</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {brand.name} Todos los derechos reservados.</span>
        <div className="footer__legal">
          {footer.legalLinks.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
