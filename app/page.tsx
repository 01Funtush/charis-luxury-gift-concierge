import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { LuxuryExperienceSection } from "@/components/landing/LuxuryExperienceSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FAQSection } from "@/components/landing/FAQSection";

import { ProductCatalogShowcase } from "@/components/landing/ProductCatalogShowcase";

export const metadata = {
  title: "CHARIS – Luxury AI Gift Concierge | Bespoke AI Gifting Experience",
  description:
    "Discover meaningful luxury gifts through a conversational AI concierge experience. Powered by open-source LLMs, curated horology, high jewelry, and fine leather goods.",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-wine-950 text-champagne-50 selection:bg-gold-500 selection:text-wine-950">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <HowItWorksSection />
        <ProductCatalogShowcase />
        <FeaturesSection />
        <LuxuryExperienceSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
