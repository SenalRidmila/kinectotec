// src/app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GrowthBanner from "@/components/GrowthBanner";
import Services from "@/components/Services";
import Technologies from "@/components/Technologies";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section: Logo + Bio */}
      <section id="hero">
        <Hero />
      </section>

      {/* Banner Carousel: Business Growth */}
      <section id="growth" className="py-10">
        <GrowthBanner />
      </section>

      {/* Services: Web, AI, App, etc. */}
      <section id="services" className="py-16 bg-brand-light/30">
        <Services />
      </section>

      {/* Technologies */}
      <section id="technologies" className="py-16">
        <Technologies />
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 bg-gray-50">
        <FAQ />
      </section>

      {/* Contact Us */}
      <section id="contact" className="py-16">
        <Contact />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}