import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Dominio de producción — actualizar cuando el sitio tenga su dominio real.
const SITE_URL = "https://www.gimnasio.com.ar";

function setMetaByName(name, content) {
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setMetaByProperty(property, content) {
  let el = document.head.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Actualiza <title>, meta description, Open Graph/Twitter y canonical en
// cada cambio de ruta — es una SPA, así que sin esto todas las páginas
// comparten el mismo <title> del index.html, que es malo para SEO.
export default function useSeo({ title, description, noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
      setMetaByProperty("og:title", title);
      setMetaByName("twitter:title", title);
    }
    if (description) {
      setMetaByName("description", description);
      setMetaByProperty("og:description", description);
      setMetaByName("twitter:description", description);
    }

    setMetaByName("robots", noindex ? "noindex, nofollow" : "index, follow");

    const url = `${SITE_URL}${pathname}`;
    setMetaByProperty("og:url", url);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description, noindex, pathname]);
}
