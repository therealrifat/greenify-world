"use client";

import { useState } from "react";

import { CategoryPicker } from "@/components/dashboard/category-picker";
import { DEMO_CATEGORIES } from "@/lib/categories";

const RequestPickUp = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Request pickup</h1>
        <p className="text-muted-foreground">
          Select the materials you want us to collect.
        </p>
      </div>

      <CategoryPicker
        categories={DEMO_CATEGORIES}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
      />
    </div>
  );
};

export default RequestPickUp;
