import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SmokeCursor } from "@/components/smoke-cursor";
import { Hero } from "@/components/sections/hero";
import { AreasSection } from "@/components/sections/areas-section";
import { SystemsSection } from "@/components/sections/systems-section";
import { ProcessSection } from "@/components/sections/process-section";
import { BlacksmithSection } from "@/components/sections/blacksmith-section";
import { CTASection } from "@/components/sections/cta-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <SmokeCursor />
      <Navbar />
      <main id="main">
        <Hero />
        <AreasSection />
        <SystemsSection />
        <ProcessSection />
        <BlacksmithSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
