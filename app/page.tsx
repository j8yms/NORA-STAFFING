import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WhatsAppConcierge } from "@/components/layout/whatsapp-concierge";
import { Audiences } from "@/components/sections/audiences";
import { Concierge } from "@/components/sections/concierge";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Standard } from "@/components/sections/standard";
import { Testimonials } from "@/components/sections/testimonials";
import { Trust } from "@/components/sections/trust";
import { getBrandAssets } from "@/lib/brand-assets";
import { siteConfig } from "@/lib/config";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.legalName,
  alternateName: "NORA",
  description:
    "NORA is an Africa-based private domestic staffing agency connecting African households with rigorously vetted nannies, housegirls (domestic assistants) and caregivers. Curated shortlists in 48–72 hours, discreet service and a 90-day placement guarantee.",
  url: "https://norastaffing.com",
  email: siteConfig.email,
  telephone: siteConfig.phone,
  slogan: siteConfig.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressRegion: siteConfig.location.region,
    addressCountry: siteConfig.location.country,
  },
  areaServed: siteConfig.areaServed.map((area) => ({
    "@type": "Place",
    name: area,
  })),
  knowsAbout: [
    "Nanny placement in Africa",
    "Housegirl placement",
    "Domestic assistant placement",
    "Caregiver and elder support placement",
    "Private domestic staffing",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      name: "Nanny placement",
      description:
        "Vetted nanny and childcare placements for African households.",
    },
    {
      "@type": "Offer",
      name: "Housegirl placement",
      description:
        "Vetted housegirl and domestic assistant placements for African households.",
    },
    {
      "@type": "Offer",
      name: "Caregiver placement",
      description:
        "Vetted caregiver and elder support placements for African households.",
    },
  ],
};

export default function HomePage() {
  const { logoUrl, officeImageUrl } = getBrandAssets();

  return (
    <>
      <Navbar logoUrl={logoUrl} />
      <main id="main-content">
        <Hero />
        <Trust />
        <Services />
        <Standard officeImageUrl={officeImageUrl} />
        <Audiences />
        <Concierge />
        <Testimonials />
      </main>
      <Footer logoUrl={logoUrl} />
      <WhatsAppConcierge />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
