import "./globals.css";
import { Barlow, Barlow_Condensed } from "next/font/google";

// Polices hébergées par le site lui-même (next/font) : plus de requête
// bloquante vers Google Fonts, fichiers servis depuis notre domaine,
// avec police de secours ajustée pour éviter les sauts de mise en page.
// Pas de preload des 7 graisses : elles concurrenceraient l'image hero.
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-barlow",
});
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-barlow-condensed",
});

// ---------------------------------------------------------------------------
// Référencement (SEO) — tout est gratuit, c'est juste du code dans le site.
// Ces métadonnées disent à Google et aux réseaux sociaux : le titre de la
// page, sa description, son adresse officielle (canonical), l'image à
// afficher quand on partage le lien (Open Graph / Twitter Card) et que la
// page a le droit d'être indexée (robots).
// ---------------------------------------------------------------------------

const SITE_URL = "https://teide-ultra-week.vercel.app";
const TITLE = "Teide Ultra Week · Arona, Tenerife · 26–28 marzo 2027";
const DESCRIPTION =
  "Teide Ultra Week, festival de trail running en Tenerife del 26 al 28 de marzo de 2027 en Arona. Cinco carreras de 10 a 170 km, mini carrera infantil, recorridos GPX, programa, voluntariado y tienda. Cruza Tenerife a pie.";
const HERO_IMAGE = "/images/image-01.webp";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Teide Ultra Week",
  authors: [{ name: "Tenerife Trail Events S.L." }],
  category: "sports",
  keywords: [
    "Teide Ultra Week",
    "trail running Tenerife",
    "trail Tenerife",
    "carrera de montaña Tenerife",
    "ultra trail Tenerife",
    "Arona trail",
    "Teide trail race",
    "course trail Tenerife",
    "Trailrunning Teneriffa",
    "UTMB Tenerife",
    "recorridos GPX Tenerife",
    "inscripción trail 2027",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Teide Ultra Week",
    title: TITLE,
    description: DESCRIPTION,
    locale: "es_ES",
    alternateLocale: ["en_US", "fr_FR", "de_DE"],
    images: [
      {
        url: HERO_IMAGE,
        width: 1672,
        height: 941,
        alt: "Corredora de trail al amanecer frente al Teide, Tenerife",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

// Données structurées schema.org : Google comprend ainsi qu'il s'agit d'un
// événement sportif, avec ses dates, son lieu et le prix de chaque course.
// Cela peut faire apparaître l'événement dans les résultats enrichis Google.
const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  name: "Teide Ultra Week",
  description:
    "Festival de trail running de tres días en Tenerife: cinco carreras de 10, 21, 50 y 100 km y un ultra de 170 km que cruza casi toda la isla, más una mini carrera infantil, con village en Arona. Proyecto escolar fictivo de organización de eventos (REK).",
  url: SITE_URL,
  image: `${SITE_URL}${HERO_IMAGE}`,
  startDate: "2027-03-26",
  endDate: "2027-03-28",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  sport: "Trail running",
  inLanguage: ["es", "en", "fr", "de"],
  location: {
    "@type": "Place",
    name: "Village Teide Ultra Week, Arona",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Arona",
      addressRegion: "Tenerife, Canarias",
      addressCountry: "ES",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Tenerife Trail Events S.L.",
    url: SITE_URL,
  },
  performer: {
    "@type": "Organization",
    name: "Tenerife Trail Events S.L.",
    url: SITE_URL,
  },
  offers: [
    { name: "Mini carrera infantil (4–12 años)", price: "5" },
    { name: "10 km", price: "18" },
    { name: "21 km", price: "32" },
    { name: "50 km", price: "55" },
    { name: "100 km", price: "120" },
    { name: "Ultra 170 km", price: "180" },
  ].map((offer) => ({
    "@type": "Offer",
    name: `Inscripción ${offer.name}`,
    price: offer.price,
    priceCurrency: "EUR",
    validFrom: "2026-12-28",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/#inscripcion`,
  })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        {/* Image principale (hero) préchargée en priorité, dans la taille
            adaptée à l'écran : c'est elle qui décide de la vitesse perçue. */}
        <link
          rel="preload"
          as="image"
          href="/images/image-01-768.webp"
          imageSrcSet="/images/image-01-768.webp 768w, /images/image-01-1280.webp 1280w, /images/image-01.webp 1672w"
          imageSizes="100vw"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
