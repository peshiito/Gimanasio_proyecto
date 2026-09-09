import { WhatsAppIcon } from "../icons/Icons";
import { waLink } from "../../content/siteContent";
import "./FloatingWhatsApp.css";

export default function FloatingWhatsApp() {
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" className="floating-wa" aria-label="Escribinos por WhatsApp">
      <span className="floating-wa__ring" aria-hidden="true" />
      <WhatsAppIcon size={26} />
    </a>
  );
}
