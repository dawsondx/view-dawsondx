import { AboutVision } from "@/components/AboutVision";
import { HeroSection } from "@/components/HeroSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ServicesSequence } from "@/components/ServicesSequence";
import { SiteFooter } from "@/components/SiteFooter";
import { SkillsSection } from "@/components/SkillsSection";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        跳到主内容
      </a>
      <HeroSection />
      <main id="main" tabIndex={-1}>
        <PortfolioSection />
        <SkillsSection />
        <AboutVision />
        <ServicesSequence />
      </main>
      <SiteFooter />
    </>
  );
}
