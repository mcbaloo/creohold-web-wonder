import HeroSection from "@/components/home/HeroSection";
import HorizontalScrollSection from "@/components/home/HorizontalScrollSection";
import EmbedConvertSection from "@/components/home/EmbedConvertSection";
import CinematicBand from "@/components/home/CinematicBand";
import SecurityComposition from "@/components/home/SecurityComposition";
import TestimonialBand from "@/components/home/TestimonialBand";
import FAQPreview from "@/components/home/FAQPreview";
import CTABand from "@/components/home/CTABand";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HorizontalScrollSection />
      <EmbedConvertSection />
      <CinematicBand />
      <SecurityComposition />
      <TestimonialBand />
      <FAQPreview />
      <CTABand />
    </>
  );
}
