import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import ActualitesSection from "@/components/ActualitesSection";
import InscriptionsSection from "@/components/InscriptionsSection";
import InscriptionFormSection from "@/components/InscriptionFormSection";
import HorairesSection from "@/components/HorairesSection";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ActualitesSection />
        <InscriptionsSection />
        <InscriptionFormSection />
        <HorairesSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
};

export default Index;
