import { CategoriesHeader } from "@/components/categories/categories-header";
import { WasteCategoriesView } from "@/components/categories/waste-categories-view";
import { DEMO_ACTIVE_CATEGORIES } from "@/lib/demo-categories";

export default function WasteCategoriesPage() {
  return (
    <main>
      <CategoriesHeader />
      <WasteCategoriesView categories={DEMO_ACTIVE_CATEGORIES} />
    </main>
  );
}
