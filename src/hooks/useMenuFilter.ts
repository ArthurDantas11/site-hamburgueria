import { useMemo, useState } from "react";
import type { MenuCategory, MenuItem } from "../types/menu";
import { normalize } from "../lib/format";

export type CategoryFilter = MenuCategory | "all";

export function useMenuFilter(items: MenuItem[]) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query);
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return normalize(`${item.name} ${item.description} ${item.tags.join(" ")}`).includes(q);
    });
  }, [items, category, query]);

  return { category, setCategory, query, setQuery, filtered };
}
