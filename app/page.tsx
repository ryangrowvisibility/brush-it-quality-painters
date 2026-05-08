import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import PhotoGallery from "./components/PhotoGallery";
import TestimonialsSection from "./components/TestimonialsSection";
import ProcessSection from "./components/ProcessSection";
import AboutSection from "./components/AboutSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Brush It Quality Painters",
  description:
    "Burlington and Oakville's trusted painting team since 2013. Joel and Nico deliver flawless interior and exterior residential painting — perfect clean lines, zero mess, and consistent results. 5.0 stars across 14 Google reviews.",
  telephone: "+1-905-638-4997",
  url: "https://brush-it-quality-painters.vercel.app",
  areaServed: ["Burlington, ON", "Oakville, ON"],
  openingHours: "Mo-Fr 08:00-17:00",
  image:
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEvy0X7rRuL9OopQUBsel36wVjrIMcn3jvz1RbTaTbSVrg-sndXPQnlVXM3vQzLF0Gh7X-7bJVVVQc-w8v3N__EXEVAanSMXfQlLrGRbXy7lkhTO_2iRqfGjPwgAWqSjCRcZ2Pryaa-WSXq=w800-h600-k-no",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "14",
    bestRating: "5",
  },
  founder: [
    { "@type": "Person", name: "Joel" },
    { "@type": "Person", name: "Nico" },
  ],
  foundingDate: "2013",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Painting Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Exterior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Accent Wall Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Trim & Millwork Painting" } },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar />
      <main>
        <HeroSection />
        <ServicesSection />
        <PhotoGallery />
        <TestimonialsSection />
        <ProcessSection />
        <AboutSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
