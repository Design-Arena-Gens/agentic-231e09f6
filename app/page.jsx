"use client";

import Hero from "@/components/hero";
import FeaturesSection from "@/components/sections/features";
import MetricsSection from "@/components/sections/metrics";
import PricingSection from "@/components/sections/pricing";
import TestimonialsSection from "@/components/sections/testimonials";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
      <Hero />
      <FeaturesSection />
      <MetricsSection />
      <PricingSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
