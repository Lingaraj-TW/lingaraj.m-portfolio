import { ContactSection } from "@/components/home/ContactSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeClosingSection } from "@/components/home/HomeClosingSection";
import { ProfessionalCredibilitySection } from "@/components/home/ProfessionalCredibilitySection";
import { ScrollEnhancements } from "@/components/home/ScrollEnhancements";
import { TechStackSection } from "@/components/home/TechStackSection";
import { WorkSamplesSection } from "@/components/home/WorkSamplesSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import FadeUp from "@/components/shared/FadeUp";

export default function Home() {
  return (
    <div
      data-portfolio-surface
      className="page-wrapper flex min-h-0 flex-col bg-transparent text-foreground"
    >
      <ScrollEnhancements />
      <Navbar />
      <HeroSection />

      <main className="flex flex-1 flex-col">
        <div className="home-content flex flex-col gap-6 py-6 sm:gap-8 sm:py-8">
          <FadeUp>
            <WorkSamplesSection />
          </FadeUp>

          <FadeUp delay={0.05}>
            <HomeClosingSection />
          </FadeUp>

          <FadeUp delay={0.05}>
            <ProfessionalCredibilitySection />
          </FadeUp>

          <FadeUp delay={0.1}>
            <TechStackSection />
          </FadeUp>

          <FadeUp delay={0.1}>
            <ContactSection />
          </FadeUp>
        </div>
      </main>

      <FadeUp delay={0.05}>
        <Footer />
      </FadeUp>
    </div>
  );
}
