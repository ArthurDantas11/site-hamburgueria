import { CATEGORY_LABELS } from "../data/menu";
import type { CategoryFilter as Filter } from "../hooks/useMenuFilter";

interface CategoryFilterProps {
  value: Filter;
  onChange: (value: Filter) => void;
}

const options: { value: Filter; label: string }[] = [
  { value: "all", label: "Todos" },
  ...Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value: value as Filter, label })),
];

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div role="tablist" aria-label="Categorias" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`h-10 shrink-0 rounded-pill border px-4 text-sm font-medium transition-colors ${
              active ? "border-amber bg-amber text-ink" : "border-line text-cream hover:border-amber"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
