import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";
import HeroSection from "@/components/sections/HeroSection";
import EngineeringSection from "@/components/sections/EngineeringSection";
import PerformanceSection from "@/components/sections/PerformanceSection";
import TechnologySection from "@/components/sections/TechnologySection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <main className="bg-porsche-black min-h-screen relative overflow-x-hidden selection:bg-porsche-red/30">
      <Navbar />
      
      {/* 
        The CanvasSequence is fixed to the viewport and plays out the 240-frame animation.
      */}
      <CanvasSequence />
      
      <div className="relative w-full">
        {/* Storytelling sections */}
        <div className="relative z-10 w-full">
          <HeroSection />
          <EngineeringSection />
          <PerformanceSection />
          <TechnologySection />
        </div>
      </div>
      
      {/* Final section with solid background to anchor the bottom */}
      <div className="relative z-20">
        <FinalCTASection />
      </div>
    </main>
  );
}
