import { AboutCtaSection } from "@/components/about/about-cta-section";
import { AboutHero } from "@/components/about/about-hero";
import { AboutMissionSection } from "@/components/about/about-mission-section";
import { AboutValuesSection } from "@/components/about/about-values-section";
import { COLLECTION_PROCESS_STEPS } from "@/components/home/how-it-works-content";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { IMPACT_COMMITMENTS, IMPACT_STATS } from "@/components/home/impact-content";
import { ImpactSection } from "@/components/home/impact-section";

export default function AboutUsPage() {
  return (
    <main>
      <AboutHero />
      <AboutMissionSection />
      <AboutValuesSection />
      <HowItWorksSection
        steps={COLLECTION_PROCESS_STEPS}
        eyebrow="Our Process"
        title="How a collection comes to life"
        description="Every request follows a clear path from submission to verified recycling, with each stage visible in your dashboard."
        ctaLabel="Request a Pickup"
      />
      <ImpactSection
        stats={IMPACT_STATS}
        commitments={IMPACT_COMMITMENTS}
        eyebrow="Our Impact"
        title="Built for measurable progress"
        description="Every pickup is tracked, weighed, and accounted for so you can see the difference your recycling habits make."
      />
      <AboutCtaSection />
    </main>
  );
}
