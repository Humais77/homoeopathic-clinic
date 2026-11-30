import { PageHero } from "@/src/components/sections/PageHero";
import { AboutTrustedCare } from "@/src/components/sections/AboutTrustedCare";
import { AboutMissionVision } from "@/src/components/sections/AboutMissionVision";
import { WhyHealByNature } from "@/src/components/sections/WhyHealByNature";
import { FounderCeoHome } from "@/src/components/sections/FounderCeoHome";
import { ConsultationSection } from "@/src/components/sections/ConsultationSection";
import { StartJourney } from "@/src/components/sections/StartJourney";

export const metadata = {
  title: 'About Us - Homoeopathic Clinic',
  description:
    'Learn about Homeopathic Clinic, our mission, and our commitment to personalized homeopathic care.',
};

export default function AboutPage() {
  return (
    <main>
      {/* Page Hero Section */}
      <PageHero
        title="About Homeopathic Clinic"
        subtitle="About Us"
        description="Homeopathic Clinic is dedicated to providing personalized homeopathic care that focuses on treating the root cause rather than just the symptoms."
        backgroundImage="/images/AboutUsHero.png"
      />
      <AboutTrustedCare />
      <AboutMissionVision />
      <WhyHealByNature/>
      <FounderCeoHome/>
      <ConsultationSection/>
      <StartJourney/>
    </main>
  );
}