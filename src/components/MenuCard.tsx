import type { KeyboardEvent } from "react";
import type { MenuItem } from "../types/menu";
import { formatPrice } from "../lib/format";
import { Tag } from "./Tag";

interface MenuCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem, triggerEl: HTMLElement) => void;
}

export function MenuCard({ item, onSelect }: MenuCardProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(item, event.currentTarget);
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      onClick={(event) => onSelect(item, event.currentTarget)}
      onKeyDown={handleKeyDown}
      className="flex cursor-pointer gap-4 rounded-card border border-line bg-surface p-3 transition-colors hover:border-amber/70 sm:flex-col sm:p-4"
    >
      <div className="size-24 shrink-0 overflow-hidden rounded-control bg-surface-2 sm:aspect-[4/3] sm:size-auto">
        {item.image ? (
          <img src={item.image} alt={item.name} loading="lazy" className="size-full object-cover" />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-full items-center justify-center bg-gradient-to-br from-ember/40 to-amber/20 font-display text-2xl text-amber/70"
          >
            FOTO
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
          <span className="shrink-0 font-semibold text-amber">{formatPrice(item.price)}</span>
        </div>
        <p className="text-sm text-muted">{item.description}</p>
        {item.tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {item.tags.map((tag) => (
              <li key={tag}>
                <Tag tag={tag} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
