import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://adastrauc3m.es";
const SITE_NAME = "Ad Astra UC3M";
const HOME_TITLE = "Ad Astra UC3M | Asociación Aeroespacial";
const HOME_DESCRIPTION =
  "Ad Astra UC3M es una asociación estudiantil de ingeniería aeroespacial. Dreaming is Looking: conoce nuestros proyectos y colabora con el futuro aeroespacial.";
const REGISTRATION_PRIVACY_DESCRIPTION =
  "Información de privacidad de la solicitud para incorporarse al equipo o a la comunidad de Ad Astra UC3M y de la Talent Database opcional.";

const ROUTE_TITLES = {
  "/": HOME_TITLE,
  "/projects": `Proyectos | ${SITE_NAME}`,
  "/projects/sigma": `Proyecto SIGMA | ${SITE_NAME}`,
  "/projects/ascend-a4": `Ascend A4 | ${SITE_NAME}`,
  "/projects/jet-engine": `Jet Engine | ${SITE_NAME}`,
  "/team": `Equipo | ${SITE_NAME}`,
  "/join": "Formulario de inscripción al Bootcamp Ad Astra UC3M",
  "/space-forum": `Inscripción al Space Forum | ${SITE_NAME}`,
  "/unirse-whatsapp": `Únete a WhatsApp | ${SITE_NAME}`,
  "/sponsors": `Colabora con Ad Astra | ${SITE_NAME}`,
  "/bootcamp": `Bootcamp | ${SITE_NAME}`,
  "/bootcamp/politica-de-privacidad": `Política de privacidad del Bootcamp Ad Astra | ${SITE_NAME}`,
  "/privacidad": `Privacidad de las inscripciones a actividades | ${SITE_NAME}`,
  "/politica-de-privacidad-asociados": "Política de privacidad de asociados | Ad Astra UC3M",
  "/inscripcion/politica-de-privacidad": "Política de privacidad de la inscripción | Ad Astra UC3M",
};

const ROUTE_DESCRIPTIONS = {
  "/space-forum": "Inscríbete al Space Forum de Ad Astra UC3M.",
  "/privacidad":
    "Información sobre el tratamiento de datos de las inscripciones a actividades de Ad Astra UC3M, su conservación y tus derechos.",
  "/politica-de-privacidad-asociados":
    "Política de privacidad de Ad Astra UC3M: inscripción y gestión interna, Talent Database y contenidos audiovisuales. Versión 1.0, de 10 de octubre de 2026.",
  "/inscripcion/politica-de-privacidad": REGISTRATION_PRIVACY_DESCRIPTION,
};

const INDEXABLE_ROUTES = new Set(["/"]);

function setMeta(attribute, name, content) {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.append(element);
  }

  element.setAttribute("content", content);
}

function setLink(rel, href, hreflang) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    if (hreflang) element.setAttribute("hreflang", hreflang);
    document.head.append(element);
  }

  element.setAttribute("href", href);
}

function removeLinks(rel) {
  document.head
    .querySelectorAll(`link[rel="${rel}"]`)
    .forEach((element) => element.remove());
}

function normalizePathname(pathname) {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = normalizePathname(pathname);
    const title = ROUTE_TITLES[normalizedPath] ?? `Página no encontrada | ${SITE_NAME}`;
    const description = ROUTE_DESCRIPTIONS[normalizedPath] ?? HOME_DESCRIPTION;
    const isIndexable = INDEXABLE_ROUTES.has(normalizedPath);
    const pageUrl = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;
    const robots = isIndexable
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : "noindex, follow";

    document.title = title;
    document.documentElement.lang = "es";

    setMeta("name", "description", description);
    setMeta("name", "robots", robots);
    setMeta("name", "googlebot", robots);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", pageUrl);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);

    if (isIndexable) {
      setLink("canonical", `${SITE_URL}/`);
      setLink("alternate", `${SITE_URL}/`, "es-ES");
      setLink("alternate", `${SITE_URL}/`, "x-default");
    } else {
      removeLinks("canonical");
      removeLinks("alternate");
    }
  }, [pathname]);

  return null;
}
