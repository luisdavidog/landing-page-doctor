import { useEffect } from "react";
import { SEOHead } from "./components/SEOHead";
import { TopBar } from "./components/TopBar";
import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { TrustBar } from "./components/TrustBar";
import { Services } from "./sections/Services";
import { WhyUs } from "./sections/WhyUs";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { FAQSection } from "./sections/FAQSection";
import { CTASection } from "./sections/CTASection";
import { Footer } from "./components/Footer";
import { FloatingWA } from "./components/FloatingWA";
import { useWhatsApp } from "./hooks/useWhatsApp";

export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://fonts.googleapis.com";
    document.head.appendChild(link);
    const link2 = document.createElement("link");
    link2.rel = "stylesheet";
    link2.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@300;400;500;600&display=swap";
    document.head.appendChild(link2);
  }, []);

  const { handleWA, handleCall } = useWhatsApp();

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", maxWidth: 480, margin: "0 auto", background: "white", minHeight: "100vh" }}>
      <SEOHead />
      <TopBar />
      <Navbar onCTA={handleWA} />
      <main>
        <Hero onCTA={handleWA} onCall={handleCall} />
        <TrustBar />
        <Services />
        <WhyUs />
        <TestimonialsSection />
        <FAQSection />
        <CTASection onCTA={handleWA} onCall={handleCall} />
      </main>
      <Footer />
      <FloatingWA onCTA={handleWA} />
    </div>
  );
}
