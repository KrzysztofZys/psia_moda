import { priceGroups } from "./prices.js";

export const SITE_URL = "https://www.psifryzjerwrzesnia.com";
export const SITE_NAME = "Psia Moda";
export const SITE_LANGUAGE = "pl-PL";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const JSON_LD_SCRIPT_ID = "seo-jsonld";

export const BUSINESS = {
  name: "Psia Moda",
  owner: "Ilona Dębicka",
  phone: "+48509154144",
  phoneDisplay: "+48 509 154 144",
  email: "ilonadebicka5@gmail.com",
  street: "ul. Bohaterów Monte Cassino 16",
  postalCode: "62-300",
  city: "Września",
  region: "Wielkopolska",
  country: "PL",
  facebookUrl: "https://www.facebook.com/psi.fryzjer.salon",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Psia+Moda+ul.+Bohater%C3%B3w+Monte+Cassino+16+62-300+Wrze%C5%9Bnia",
};

export const ROUTES = [
  {
    path: "/",
    title: "Psia Moda – groomer we Wrześni | Strzyżenie psów i kotów",
    description:
      "Salon groomerski Psia Moda we Wrześni. Kąpanie, strzyżenie i stylizacja psów i kotów, ceny orientacyjne i kontakt telefoniczny.",
    breadcrumb: null,
    changeFrequency: "monthly",
    priority: "1.0",
  },
  {
    path: "/about",
    title: "O mnie – Ilona Dębicka, groomerka | Psia Moda Września",
    description:
      "Poznaj Ilonę Dębicką – groomerkę z pasją i właścicielkę salonu Psia Moda we Wrześni. Doświadczenie i profesjonalna pielęgnacja zwierząt.",
    breadcrumb: "O mnie",
    changeFrequency: "yearly",
    priority: "0.7",
  },
  {
    path: "/gallery",
    title: "Galeria – strzyżenie i stylizacja psów | Psia Moda",
    description:
      "Galeria zdjęć salonu Psia Moda we Wrześni. Zobacz efekty strzyżenia, kąpania i stylizacji psów oraz zadbaj o wygląd swojego pupila.",
    breadcrumb: "Galeria",
    changeFrequency: "monthly",
    priority: "0.8",
  },
  {
    path: "/prices",
    title: "Cennik usług groomerskich | Psia Moda Września",
    description:
      "Cennik usług groomerskich we Wrześni: pakiety Pupila i Czyścioszka, pazurki i kosmetyka uszu dla małych, średnich i dużych psów.",
    breadcrumb: "Cennik",
    changeFrequency: "monthly",
    priority: "0.9",
  },
  {
    path: "/contact",
    title: "Kontakt i umawianie wizyt | Psia Moda Września",
    description:
      "Skontaktuj się z Psia Moda we Wrześni i umów wizytę. Telefon +48 509 154 144, ul. Bohaterów Monte Cassino 16, 62-300 Września.",
    breadcrumb: "Kontakt",
    changeFrequency: "yearly",
    priority: "0.8",
  },
];

export const NOT_FOUND_META = {
  path: "/404",
  title: "Nie znaleziono strony | Psia Moda",
  description: "Strona, której szukasz, nie istnieje lub została przeniesiona.",
  noindex: true,
};

export function normalizePath(pathname = "/") {
  if (!pathname || pathname === "/") {
    return "/";
  }

  const cleanPath = pathname
    .split(/[?#]/)[0]
    .replace(/\/+$/, "")
    .replace(/\.html$/, "");
  return cleanPath || "/";
}

export function getRouteMeta(pathname) {
  const normalizedPath = normalizePath(pathname);
  return (
    ROUTES.find((route) => route.path === normalizedPath) || NOT_FOUND_META
  );
}

export function getCanonicalUrl(pathname) {
  const normalizedPath = normalizePath(pathname);
  return normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
}

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function getBusinessSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    alternateName: "Psia Moda – Salon Groomerski",
    description:
      "Salon groomerski we Wrześni oferujący kąpanie, strzyżenie i stylizację psów oraz kotów.",
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    logo: `${SITE_URL}/logo.png`,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    priceRange: "30–280 zł",
    founder: {
      "@type": "Person",
      name: BUSINESS.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      postalCode: BUSINESS.postalCode,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: {
      "@type": "City",
      name: BUSINESS.city,
    },
    hasMap: BUSINESS.mapsUrl,
    sameAs: [BUSINESS.facebookUrl],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "17:00",
      },
    ],
  };
}

function getWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: SITE_LANGUAGE,
    publisher: {
      "@id": BUSINESS_ID,
    },
  };
}

function getBreadcrumbSchema(meta) {
  if (!meta.breadcrumb) {
    return null;
  }

  return {
    "@type": "BreadcrumbList",
    "@id": `${getCanonicalUrl(meta.path)}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Strona główna",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: meta.breadcrumb,
        item: getCanonicalUrl(meta.path),
      },
    ],
  };
}

function getPriceCatalogSchema() {
  return {
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/prices#offer-catalog`,
    name: "Cennik usług groomerskich Psia Moda",
    itemListElement: priceGroups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Offer",
        name: `${item.name} – ${group.title.toLowerCase()}`,
        price: String(item.price),
        priceCurrency: "PLN",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          serviceType: "Grooming",
          provider: {
            "@id": BUSINESS_ID,
          },
          areaServed: {
            "@type": "City",
            name: BUSINESS.city,
          },
        },
      })),
    ),
  };
}

export function buildStructuredData(pathname) {
  const meta = getRouteMeta(pathname);
  const canonicalUrl = getCanonicalUrl(meta.path);
  const graph = [];

  if (!meta.noindex) {
    graph.push(
      getBusinessSchema(),
      getWebsiteSchema(),
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: SITE_LANGUAGE,
        isPartOf: {
          "@id": WEBSITE_ID,
        },
        about: {
          "@id": BUSINESS_ID,
        },
      },
      getBreadcrumbSchema(meta),
    );

    if (meta.path === "/prices") {
      graph.push(getPriceCatalogSchema());
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph.filter(Boolean),
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function serializeStructuredData(pathname) {
  return JSON.stringify(buildStructuredData(pathname)).replaceAll(
    "<",
    "\\u003c",
  );
}

export function renderHeadTags(pathname) {
  const meta = getRouteMeta(pathname);
  const canonicalUrl = getCanonicalUrl(meta.path);
  const robots = meta.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large";
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="author" content="${escapeHtml(BUSINESS.owner)}" />`,
    `<meta name="theme-color" content="#4e2266" />`,
  ];

  if (!meta.noindex) {
    tags.push(
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
      `<meta property="og:locale" content="pl_PL" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      `<meta property="og:image" content="${escapeHtml(DEFAULT_OG_IMAGE)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Psia Moda – salon groomerski we Wrześni" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(DEFAULT_OG_IMAGE)}" />`,
    );
  }

  tags.push(
    `<script id="${JSON_LD_SCRIPT_ID}" type="application/ld+json">${serializeStructuredData(meta.path)}</script>`,
  );

  return tags.join("\n    ");
}
