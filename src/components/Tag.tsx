import type { MenuTag } from "../types/menu";

const styles: Record<MenuTag, string> = {
  "mais pedido": "bg-amber text-ink",
  vegetariano: "bg-emerald-900/60 text-emerald-200",
  picante: "bg-ember text-cream",
  novo: "bg-surface-2 text-amber border border-amber/40",
};

export function Tag({ tag }: { tag: MenuTag }) {
  return (
    <span className={`rounded-pill px-2.5 py-0.5 text-xs font-semibold capitalize ${styles[tag]}`}>{tag}</span>
  );
}
