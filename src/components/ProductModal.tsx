import { useEffect, useRef, useState } from "react";
import {
  BURGER_ADDONS,
  type AddonId,
  type AddProductPayload,
  type SelectedAddon,
} from "../data/addons";
import { formatPrice } from "../lib/format";
import type { MenuItem } from "../types/menu";
import { AddonRow } from "./AddonRow";

const MAX_NOTES_LENGTH = 200;
const ANIMATION_MS = 280;

interface ProductModalProps {
  item: MenuItem;
  triggerEl: HTMLElement;
  onClose: () => void;
  onAdd: (payload: AddProductPayload) => void;
}

/**
 * Calcula o deslocamento (translate) e a escala (scale) entre o centro da tela
 * e o card que foi clicado, para o modal nascer do card e voltar para ele ao fechar.
 */
function getCardTransform(triggerEl: HTMLElement): string {
  const rect = triggerEl.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const dx = rect.left + rect.width / 2 - vw / 2;
  const dy = rect.top + rect.height / 2 - vh / 2;

  const targetWidth = vw < 640 ? vw : Math.min(512, vw - 32);
  const targetHeight = vw < 640 ? vh : Math.min(620, vh * 0.9);
  const scale = Math.max(0.28, Math.min(0.92, Math.min(rect.width / targetWidth, rect.height / targetHeight)));

  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ProductModal({ item, triggerEl, onClose, onAdd }: ProductModalProps) {
  const reducedMotion = prefersReducedMotion();

  // Controla se o modal está visível no centro (true) ou recolhido na posição do card (false)
  const [isVisible, setIsVisible] = useState(() => reducedMotion);

  // Guarda a quantidade de cada adicional pelo id, ex.: { bacon: 2, queijo: 1 }
  const [quantities, setQuantities] = useState<Partial<Record<AddonId, number>>>({});

  // Guarda o texto digitado no campo "Observações"
  const [notes, setNotes] = useState("");

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const isBurger = item.category === "burgers";

  // Soma (preço do adicional × quantidade) apenas quando o item é um burger
  const addonsTotal = isBurger
    ? BURGER_ADDONS.reduce((sum, addon) => sum + addon.price * (quantities[addon.id] ?? 0), 0)
    : 0;

  const total = Math.round((item.price + addonsTotal) * 100) / 100;

  function requestClose() {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (prefersReducedMotion()) {
      triggerEl.focus({ preventScroll: true });
      onClose();
      return;
    }

    setIsVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      triggerEl.focus({ preventScroll: true });
      onClose();
    }, ANIMATION_MS);
  }

  // Ao montar: trava o scroll da página atrás, foca o botão X e dispara a animação de entrada
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeButtonRef.current?.focus({ preventScroll: true });

    let raf1 = 0;
    let raf2 = 0;
    if (!reducedMotion) {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    }

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [reducedMotion]);

  // Fecha na tecla Esc
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function updateAddonQuantity(addonId: AddonId, nextQuantity: number) {
    setQuantities((prev) => ({
      ...prev,
      [addonId]: nextQuantity,
    }));
  }

  function handleAdd() {
    if (isClosingRef.current) return;

    const selectedAddons: SelectedAddon[] = isBurger
      ? BURGER_ADDONS.filter((addon) => (quantities[addon.id] ?? 0) > 0).map((addon) => ({
          addon,
          quantity: quantities[addon.id] ?? 0,
        }))
      : [];

    onAdd({
      item,
      addons: selectedAddons,
      notes: notes.trim(),
      total,
    });

    requestClose();
  }

  const panelTransform = reducedMotion
    ? undefined
    : isVisible
      ? "translate3d(0, 0, 0) scale(1)"
      : getCardTransform(triggerEl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center sm:p-4">
      {/* Fundo escurecido: clicar nele fecha o modal */}
      <div
        aria-hidden="true"
        onClick={requestClose}
        style={{ transitionDuration: `${ANIMATION_MS}ms` }}
        className={`fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity ease-out motion-reduce:transition-none ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Caixa do modal: tela toda no celular, card centralizado a partir de sm (640px+) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        style={{
          transform: panelTransform,
          opacity: isVisible ? 1 : 0,
          transitionDuration: `${ANIMATION_MS}ms`,
        }}
        className="relative z-10 flex h-dvh w-full flex-col overflow-hidden bg-surface transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:h-auto sm:max-h-[90dvh] sm:max-w-lg sm:rounded-card sm:border sm:border-line sm:shadow-2xl"
      >
        {/* Botão X para fechar */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={requestClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-3 right-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-pill border border-line bg-ink/80 text-lg font-bold text-cream backdrop-blur-sm transition-colors hover:border-amber hover:text-amber"
        >
          ✕
        </button>

        {/* Área interna com rolagem */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* 1. Foto (ou placeholder), nome, descrição e preço base */}
          <div className="aspect-[16/10] w-full overflow-hidden bg-surface-2">
            {item.image ? (
              <img src={item.image} alt={item.name} className="size-full object-cover" />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-full items-center justify-center bg-gradient-to-br from-ember/40 to-amber/20 font-display text-4xl text-amber/70"
              >
                FOTO
              </div>
            )}
          </div>

          <div className="space-y-6 p-5">
            <div>
              <h2 id="product-modal-title" className="text-3xl font-extrabold leading-tight">
                {item.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{item.description}</p>
              <p className="mt-3 text-lg font-semibold text-amber">{formatPrice(item.price)}</p>
            </div>

            {/* 2. Adicionais (apenas para burgers) */}
            {isBurger && (
              <div className="border-t border-line pt-5">
                <div className="mb-2 flex items-baseline justify-between">
                  <h3 className="text-xl font-bold text-cream">Adicionais</h3>
                  <span className="text-xs text-muted">Máx. 5 por item</span>
                </div>

                <div className="divide-y divide-line/60">
                  {BURGER_ADDONS.map((addon) => (
                    <AddonRow
                      key={addon.id}
                      addon={addon}
                      quantity={quantities[addon.id] ?? 0}
                      onChange={(next) => updateAddonQuantity(addon.id, next)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 3. Campo "Observações" (até 200 caracteres) */}
            <div className="border-t border-line pt-5">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="product-notes" className="font-display text-xl font-bold uppercase tracking-wide">
                  Observações
                </label>
                <span className="text-xs text-muted tabular-nums">
                  {notes.length}/{MAX_NOTES_LENGTH}
                </span>
              </div>

              <textarea
                id="product-notes"
                rows={3}
                maxLength={MAX_NOTES_LENGTH}
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, MAX_NOTES_LENGTH))}
                placeholder="Ex.: sem cebola, ponto da carne bem passado…"
                className="w-full resize-none rounded-control border border-line bg-surface-2 p-3 text-base text-cream placeholder:text-muted focus:border-amber sm:text-sm"
              />
            </div>
          </div>
        </div>

        {/* 4. Botão fixo no rodapé */}
        <div className="shrink-0 border-t border-line bg-surface p-4">
          <button
            type="button"
            onClick={handleAdd}
            className="flex h-12 w-full cursor-pointer items-center justify-center rounded-pill bg-amber px-6 text-base font-semibold text-ink transition-colors hover:bg-amber-dark"
          >
            Adicionar • {formatPrice(total)}
          </button>
        </div>
      </div>
    </div>
  );
}
