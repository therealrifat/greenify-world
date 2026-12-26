import { CategoriesHeader } from "@/components/categories/categories-header";
import { WasteCategoriesView } from "@/components/categories/waste-categories-view";
import { publicActiveCategory } from "@/lib/api/public";


export default async function WasteCategoriesPage() {
   const activeCategories = await publicActiveCategory()
  return (
    <main>
      <CategoriesHeader />
      <WasteCategoriesView categories={activeCategories} />
    </main>
  );
}
