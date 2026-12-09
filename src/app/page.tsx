import Preloader from "@/components/layout/Preloader";
import Navbar from "@/components/sections/Navbar";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import Hero from "@/components/sections/Hero";
import BrandSection from "@/components/sections/BrandSection";
import ChallengeSection from "@/components/sections/ChallengeSection";
import SolutionSection from "@/components/sections/SolutionSection";
import ResultsSection from "@/components/sections/ResultsSection";
import FoundersSection from "@/components/sections/FoundersSection";
import SiteFooter from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-bg-light text-ink-dark">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <BrandSection />
        <ChallengeSection />
        <SolutionSection />
        <ResultsSection />
        <FoundersSection />
      </main>
      <SiteFooter />
    </div>
  );
}
