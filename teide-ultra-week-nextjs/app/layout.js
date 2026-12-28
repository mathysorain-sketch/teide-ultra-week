import "./globals.css";

// Métadonnées de la page : titre de l'onglet et description pour Google
// et les partages sur les réseaux sociaux.
export const metadata = {
  title: "Teide Ultra Week · Arona, Tenerife · 26–28 marzo 2027",
  description:
    "Teide Ultra Week · 26–28 de marzo de 2027 · Arona, Tenerife. Cinco carreras de trail de 10 a 170 km, recorridos GPX e inscripciones.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
