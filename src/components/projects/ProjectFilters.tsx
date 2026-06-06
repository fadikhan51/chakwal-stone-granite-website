import type { ProjectFilter } from "@/lib/projects";
import { cn } from "@/utils/cn";

type ProjectFiltersProps = {
  filters: ProjectFilter[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
};

export function ProjectFilters({
  filters,
  activeFilter,
  onFilterChange,
}: ProjectFiltersProps) {
  return (
    <div className="mb-16 flex flex-wrap justify-center gap-4">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onFilterChange(filter.id)}
            className={cn(
              "font-label-md rounded-full border px-6 py-2 transition-all",
              isActive
                ? "border-tertiary bg-tertiary text-on-tertiary"
                : "border-outline-variant text-on-surface-variant hover:border-tertiary hover:text-tertiary",
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
