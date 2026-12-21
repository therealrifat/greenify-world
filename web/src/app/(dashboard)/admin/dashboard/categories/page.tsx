import { AddCategoryDialog } from "@/components/dashboard/add-category-dialog";
import { CategoriesTable } from "@/components/dashboard/categories-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories } from "@/lib/api/admin";
// import { DEMO_CATEGORIES } from "@/lib/categories";

export default async function CategoriesPage() {
  const categories = await getCategories()

  console.log(categories)
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">View all categories</h1>
          <p className="text-muted-foreground">
            Review demo waste categories, descriptions, and collection prices.
          </p>
        </div>
        <AddCategoryDialog />
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <CardTitle>Category details</CardTitle>
          <p className="text-sm text-muted-foreground">
            {categories.length} categories
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <CategoriesTable categories={categories} />
        </CardContent>
      </Card>
    </div>
  );
}
