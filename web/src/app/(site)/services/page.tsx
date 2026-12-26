import { ServicesHeader } from "@/components/services/services-header";
import { ServicesSection } from "@/components/services/services-section";
import { publicActiveCategory } from "@/lib/api/public";
import { DEMO_ACTIVE_CATEGORIES } from "@/lib/demo-categories";


export default async function ServicesPage() {

  const activeCategories = await publicActiveCategory()
  // console.log(activeCategories)
  
  return (
    <main>
      <ServicesHeader />
      <ServicesSection categories={activeCategories} />
    </main>
  );
}
