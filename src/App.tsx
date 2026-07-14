import CustomCursor from "./components/CustomCursor";
import SmoothScroll from "./components/SmoothScroll";
import HeroSection from "./components/HeroSection";
import LivingSystemSection from "./components/LivingSystemSection";
import OrganicSolutionsSection from "./components/OrganicSolutionsSection";
import NatureLabSection from "./components/NatureLabSection";
import BoundlessBeautySection from "./components/BoundlessBeautySection";
import ImpactMetricsSection from "./components/ImpactMetricsSection";
import EcoJournalSection from "./components/EcoJournalSection";
import FinalCTASection from "./components/FinalCTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative bg-[#3D4039] overflow-hidden min-h-screen text-[#F3F3EE]">
      {/* 1. Global Interactive Tools */}
      <CustomCursor />
      <SmoothScroll />

      {/* 2. Structured Botanical Sections */}
      <HeroSection />
      
      <div id="about">
        <LivingSystemSection />
      </div>

      <div id="store">
        <OrganicSolutionsSection />
      </div>

      <div id="nature-lab">
        <NatureLabSection />
      </div>

      <BoundlessBeautySection />
      
      <ImpactMetricsSection />
      
      <div id="journal">
        <EcoJournalSection />
      </div>

      <FinalCTASection />

      {/* 3. Global Footer */}
      <Footer />
    </div>
  );
}
