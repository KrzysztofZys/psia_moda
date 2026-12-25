import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  BUSINESS,
  DEFAULT_OG_IMAGE,
  JSON_LD_SCRIPT_ID,
  SITE_NAME,
  getCanonicalUrl,
  getRouteMeta,
  serializeStructuredData,
} from "../../data/seo";

const OG_IMAGE_ALT = "Psia Moda – salon groomerski we Wrześni";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`,
  );

  if (content === null) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');

  if (href === null) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function setStructuredData(pathname) {
  let script = document.getElementById(JSON_LD_SCRIPT_ID);

  if (!script) {
    script = document.createElement("script");
    script.id = JSON_LD_SCRIPT_ID;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  script.textContent = serializeStructuredData(pathname);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const canonicalUrl = getCanonicalUrl(meta.path);
    const isIndexable = !meta.noindex;

    document.documentElement.lang = "pl";
    document.title = meta.title;

    setMeta("name", "description", meta.description);
    setMeta(
      "name",
      "robots",
      isIndexable ? "index, follow, max-image-preview:large" : "noindex, nofollow",
    );
    setMeta("name", "author", BUSINESS.owner);
    setCanonical(isIndexable ? canonicalUrl : null);

    setMeta("property", "og:locale", isIndexable ? "pl_PL" : null);
    setMeta("property", "og:type", isIndexable ? "website" : null);
    setMeta("property", "og:site_name", isIndexable ? SITE_NAME : null);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", isIndexable ? canonicalUrl : null);
    setMeta("property", "og:image", isIndexable ? DEFAULT_OG_IMAGE : null);
    setMeta("property", "og:image:width", isIndexable ? "1200" : null);
    setMeta("property", "og:image:height", isIndexable ? "630" : null);
    setMeta("property", "og:image:alt", isIndexable ? OG_IMAGE_ALT : null);

    setMeta("name", "twitter:card", isIndexable ? "summary_large_image" : null);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", isIndexable ? DEFAULT_OG_IMAGE : null);

    setStructuredData(meta.path);
  }, [pathname]);

  return null;
}
