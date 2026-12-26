import { CalendarCheck2, Leaf, Recycle } from "lucide-react";

import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { COLLECTION_PROCESS_STEPS } from "@/components/home/how-it-works-content";
import { SiteHero } from "@/components/home/site-hero";
import { WasteCategoryCarousel } from "@/components/home/waste-category-carousel";
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section";
import { WHY_CHOOSE_US_BENEFITS } from "@/components/home/why-choose-us-content";
import { DEMO_ACTIVE_CATEGORIES } from "./demo-categories";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1600&q=80";

export default function Home() {
  return (
    <main>
      <SiteHero
        heading="Turn waste into a"
        headingAccent="cleaner tomorrow"
        description="Greenify World connects homes and businesses with dependable waste pickup, transparent collection weights, and responsible recycling - all from one easy dashboard."
        imageSrc={HERO_IMAGE}
        imageAlt="Workers sorting recyclable waste materials at a recycling facility"
        highlights={[
          { icon: CalendarCheck2, label: "Easy pickup scheduling" },
          { icon: Recycle, label: "Responsible recycling" },
          { icon: Leaf, label: "Cleaner communities" },
        ]}
        stats={[
          { value: "24/7", label: "Online requests" },
          { value: "100%", label: "Transparent pricing" },
          { value: "End-to-end", label: "Pickup to recycling" },
        ]}
        footnote="Simple to request. Easy to track. Better for the planet."
      />
      <WasteCategoryCarousel categories={DEMO_ACTIVE_CATEGORIES} />
      <WhyChooseUsSection benefits={WHY_CHOOSE_US_BENEFITS} />
      <HowItWorksSection steps={COLLECTION_PROCESS_STEPS} />
    </main>
  );
}
