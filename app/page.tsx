import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import ValuesSection from "@/components/ValuesSection";
import WorkSection from "@/components/WorkSection";
import ContactFooter from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ValuesSection />
      <WorkSection />
      <ContactFooter />
    </>
  );
}
