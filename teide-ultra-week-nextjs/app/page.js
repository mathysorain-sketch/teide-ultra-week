import Script from "next/script";
import NavigationHero from "@/components/sections/NavigationHero";
import RacesRoutesProgramme from "@/components/sections/RacesRoutesProgramme";
import VillageParticipateTshirts from "@/components/sections/VillageParticipateTshirts";
import RegistrationForm from "@/components/sections/RegistrationForm";
import VolunteerForm from "@/components/sections/VolunteerForm";
import InfoFaqFooter from "@/components/sections/InfoFaqFooter";
import ShopView from "@/components/sections/ShopView";
import LiveView from "@/components/sections/LiveView";
import SizeGuideDialog from "@/components/sections/SizeGuideDialog";

// Page principale du site.
// Elle assemble les composants de section, dans le même ordre que le site
// d'origine. Le Shop (#tienda) et le Live (#live) sont des vues plein écran
// affichées/masquées par public/js/site.js selon l'ancre dans l'URL.
export default function HomePage() {
  return (
    <>
      <main className="view" id="view-main">
        <NavigationHero />
        <RacesRoutesProgramme />
        <VillageParticipateTshirts />
        <RegistrationForm />
        <VolunteerForm />
        <InfoFaqFooter />
      </main>

      <ShopView />
      <LiveView />
      <SizeGuideDialog />

      {/* Logique interactive : traductions ES/EN/FR/DE, courses, GPX,
          Shop, Live, guide des tailles et formulaires. */}
      <Script src="/js/site.js" strategy="afterInteractive" />
    </>
  );
}
