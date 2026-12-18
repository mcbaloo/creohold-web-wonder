import HeroSection from "@/components/home/HeroSection";
import HorizontalScrollSection from "@/components/home/HorizontalScrollSection";
import EmbedConvertSection from "@/components/home/EmbedConvertSection";
import CinematicBand from "@/components/home/CinematicBand";
import TestimonialBand from "@/components/home/TestimonialBand";
import FAQPreview from "@/components/home/FAQPreview";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero is sticky - stays pinned while the next section slides over it */}
      <div className="sticky top-0 z-0">
        <HeroSection />
      </div>
      {/* All subsequent sections sit above the sticky hero */}
      <div className="relative z-10">
        <HorizontalScrollSection />
        <EmbedConvertSection />
        <CinematicBand />
        <TestimonialBand />
        <FAQPreview />
      </div>
    </div>
  );
}
