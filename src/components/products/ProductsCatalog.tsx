"use client";

import { useMemo, useState } from "react";
import { MaterialIcon } from "@/components/ui";
import type { ProductsContent } from "@/lib/content";
import { filterProducts, type ProductCategory } from "@/lib/products";
import { cn } from "@/utils/cn";
import { ProductCard } from "./ProductCard";
import { ProductFilters } from "./ProductFilters";

type ProductsCatalogProps = {
  filters: ProductsContent["filters"];
  products: ProductsContent["products"];
  loadMore: ProductsContent["loadMore"];
};

export function ProductsCatalog({ filters, products, loadMore }: ProductsCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("all");
  const [visibleCount, setVisibleCount] = useState(loadMore.initialCount);

  const filteredProducts = useMemo(
    () => filterProducts(products, activeFilter),
    [products, activeFilter],
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId as ProductCategory);
    setVisibleCount(loadMore.initialCount);
  };

  const handleLoadMore = () => {
    setVisibleCount((count) => count + loadMore.increment);
  };

  return (
    <>
      <ProductFilters
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      <div className="pb-section-padding">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {visibleProducts.length === 0 ? (
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-12 text-center">
            No products found in this category.
          </p>
        ) : null}

        {hasMore ? (
          <div className="mt-16 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className={cn(
                "font-label-md text-label-md flex items-center gap-2 rounded-lg border border-outline px-8 py-3",
                "text-on-surface transition-colors hover:bg-surface-variant",
              )}
            >
              {loadMore.label}
              <MaterialIcon name="expand_more" className="text-[18px]" />
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
