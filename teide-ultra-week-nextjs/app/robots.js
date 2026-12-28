// Génère automatiquement https://teide-ultra-week.vercel.app/robots.txt
// Ce fichier dit aux robots des moteurs de recherche (Google, Bing…) :
// « vous pouvez visiter et indexer tout le site, sauf les routes API
// (les formulaires), et voici l'adresse du sitemap ».

const SITE_URL = "https://teide-ultra-week.vercel.app";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
