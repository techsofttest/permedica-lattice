import { HeroSection } from "@/components/home/HeroSection";
import { AudienceSelectorSection } from "@/components/home/AudienceSelectorSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductPortfolioSection } from "@/components/home/ProductPortfolioSection";
import { CategoryAnchorsSection } from "@/components/home/CategoryAnchorsSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { EducationSection } from "@/components/home/EducationSection";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function Home() {
  return (
    <main className="overflow-hidden bg-paper">
      <HeroSection />
      <AudienceSelectorSection />
      <AboutSection />
      <ProductPortfolioSection />
      <CategoryAnchorsSection />
      <TechnologySection />
      <EducationSection />
      <ContactBannerSection />
      <ContactSection />
    </main>
  );
}
