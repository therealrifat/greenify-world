import { ServicesHeader } from "@/components/services/services-header";
import { ServicesSection } from "@/components/services/services-section";
import { DEMO_ACTIVE_CATEGORIES } from "@/lib/demo-categories";

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeader />
      <ServicesSection categories={DEMO_ACTIVE_CATEGORIES} />
    </main>
  );
}
