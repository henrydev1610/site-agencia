import { AboutSection } from "@/sections/AboutSection";
import { ContactSection } from "@/sections/ContactSection";
import { HeroSection } from "@/sections/HeroSection";
import { MarqueeStrip } from "@/sections/MarqueeStrip";
import { ServicesSection } from "@/sections/ServicesSection";
import { SiteFooter } from "@/sections/SiteFooter";
import { WorkSection } from "@/sections/WorkSection";

export default function HomePage() {
  return (
    <main className="bg-base text-paper">
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <ServicesSection />
      <MarqueeStrip />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
