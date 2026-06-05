import type { ProductFilter } from "@/lib/products";
import { cn } from "@/utils/cn";

type ProductFiltersProps = {
  filters: ProductFilter[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
};

export function ProductFilters({
  filters,
  activeFilter,
  onFilterChange,
}: ProductFiltersProps) {
  return (
    <div className="mt-12 flex flex-wrap gap-4 border-b border-outline-variant/50 pb-4">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onFilterChange(filter.id)}
            className={cn(
              "font-label-md text-label-md px-1 pb-2 transition-colors",
              isActive
                ? "border-b-2 border-tertiary text-tertiary"
                : "text-on-surface-variant hover:text-tertiary",
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
