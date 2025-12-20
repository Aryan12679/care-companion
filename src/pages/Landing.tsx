import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeatureStrip } from "@/components/landing/FeatureStrip";
import { HowUQEThinks } from "@/components/landing/HowUQEThinks";
import { CrownModuleHighlight } from "@/components/landing/CrownModuleHighlight";
import { Footer } from "@/components/landing/Footer";

const Landing = () => {
  return (
    <div className="min-h-screen relative">
      {/* Theme Switcher - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeSwitcher />
      </div>

      {/* Hero Section */}
      <HeroSection />

      {/* Feature Strip */}
      <FeatureStrip />

      {/* How UQE Thinks */}
      <HowUQEThinks />

      {/* Crown Module Highlight */}
      <CrownModuleHighlight />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Landing;
