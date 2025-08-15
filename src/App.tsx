import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { WhyChooseSection } from "@/components/why-choose-section";
import { CollaboratorsSection } from "@/components/collaborators-section";
import { ContactSection } from "@/components/contact-section";
import { StarField } from "@/components/star-field";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function App() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Angelica Diaz",
    jobTitle: "Creadora de Contenido UGC",
    description:
      "Creadora de contenido UGC especializada en lifestyle, belleza, moda y skincare",
    url: "https://angelicadiaz.com",
    sameAs: [
      "https://instagram.com/arevaloangelicadiadiaz",
      "https://tiktok.com/@angelicadiaz0724",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+57-301-713-5509",
      contactType: "customer service",
      email: "diazarevaloangelica20@gmail.com",
    },
    knowsAbout: [
      "Fotografía de belleza",
      "Contenido UGC",
      "Lifestyle",
      "Moda",
      "Skincare",
      "Fotografía de productos",
    ],
    offers: {
      "@type": "Service",
      name: "Servicios de Contenido UGC y Fotografía",
      description:
        "Creación de contenido auténtico para marcas de belleza, lifestyle y moda",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="relative min-h-screen bg-black overflow-x-hidden">
        <StarField />
        <div className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WhyChooseSection />
          <CollaboratorsSection />
          <ContactSection />
        </div>
        <WhatsAppButton />
      </main>
    </>
  );
}
