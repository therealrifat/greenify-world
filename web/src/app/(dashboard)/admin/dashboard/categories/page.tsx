import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DEMO_CATEGORIES } from "@/lib/categories";
import { formatCurrency } from "@/lib/request-pickup";

const CategoriesPage = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">View all categories</h1>
        <p className="text-muted-foreground">
          Review demo waste categories, descriptions, and collection prices.
        </p>
      </div>

      <Card>
        <CardHeader className="gap-2 border-b">
          <CardTitle>Category details</CardTitle>
          <p className="text-sm text-muted-foreground">
            {DEMO_CATEGORIES.length} categories
          </p>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Image</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Price / kg</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DEMO_CATEGORIES.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {category.id}
                  </TableCell>
                  <TableCell>
                    <Image
                      src={category.imageUrl}
                      alt={`${category.name} category`}
                      width={40}
                      height={40}
                      unoptimized
                      className="size-10 rounded-md object-cover ring-1 ring-border"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {category.description}
                  </TableCell>
                  <TableCell>{formatCurrency(category.pricePerKg)}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        category.status === "active"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-border bg-muted text-muted-foreground"
                      }
                    >
                      {category.status === "active" ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${category.name}`}
                        title="Edit"
                      >
                        <Pencil />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${category.name}`}
                        title="Delete"
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CategoriesPage;
