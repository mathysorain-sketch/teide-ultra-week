// Génère automatiquement https://teide-ultra-week.vercel.app/sitemap.xml
// Le sitemap est la liste des pages du site que l'on donne à Google pour
// l'aider à découvrir et indexer le site. Ici le site tient sur une seule
// page (les sections Carreras, Programa, Tienda, Live… sont des ancres
// #carreras, #tienda… de cette même page), donc une seule adresse suffit.

const SITE_URL = "https://teide-ultra-week.vercel.app";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
