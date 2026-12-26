import { MAX_ADDON_QTY, MIN_ADDON_QTY, type Addon } from "../data/addons";
import { formatPrice } from "../lib/format";

interface AddonRowProps {
  addon: Addon;
  quantity: number;
  onChange: (nextQuantity: number) => void;
}

export function AddonRow({ addon, quantity, onChange }: AddonRowProps) {
  const isMin = quantity <= MIN_ADDON_QTY;
  const isMax = quantity >= MAX_ADDON_QTY;

  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0 text-sm sm:text-base">
        <span className="font-medium text-cream">{addon.name}</span>{" "}
        <span className="text-muted">(+ {formatPrice(addon.price)})</span>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(MIN_ADDON_QTY, quantity - 1))}
          disabled={isMin}
          aria-label={`Diminuir ${addon.name}`}
          className="flex size-8 cursor-pointer items-center justify-center rounded-pill border border-line bg-surface-2 text-lg leading-none font-bold text-cream transition-colors hover:border-amber hover:text-amber disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line disabled:hover:text-cream"
        >
          -
        </button>

        <span aria-live="polite" className="w-4 text-center text-sm font-semibold tabular-nums">
          {quantity}
        </span>

        <button
          type="button"
          onClick={() => onChange(Math.min(MAX_ADDON_QTY, quantity + 1))}
          disabled={isMax}
          aria-label={`Aumentar ${addon.name}`}
          className="flex size-8 cursor-pointer items-center justify-center rounded-pill border border-line bg-surface-2 text-lg leading-none font-bold text-cream transition-colors hover:border-amber hover:text-amber disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-line disabled:hover:text-cream"
        >
          +
        </button>
      </div>
    </div>
  );
}
