import AboutSection from "@/components/AboutSection";
import ValuesSection from "@/components/ValuesSection";
import ContactFooter from "@/components/ContactFooter";
import StatsSection from "@/components/StatsSection";

export default function AboutPage() {
  return (
    <div className="pt-8">
      <AboutSection />
      <StatsSection />
      <ValuesSection />
      <ContactFooter />
    </div>
  );
}
