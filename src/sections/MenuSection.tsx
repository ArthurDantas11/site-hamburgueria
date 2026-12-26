import { useState } from "react";
import { Container } from "../components/Container";
import { SectionHeading } from "../components/SectionHeading";
import { CategoryFilter } from "../components/CategoryFilter";
import { SearchInput } from "../components/SearchInput";
import { MenuCard } from "../components/MenuCard";
import { ProductModal } from "../components/ProductModal";
import type { AddProductPayload } from "../data/addons";
import { menuItems } from "../data/menu";
import { useMenuFilter } from "../hooks/useMenuFilter";
import type { MenuItem } from "../types/menu";

interface SelectedProductState {
  item: MenuItem;
  triggerEl: HTMLElement;
}

export function MenuSection() {
  const { category, setCategory, query, setQuery, filtered } = useMenuFilter(menuItems);
  const [selected, setSelected] = useState<SelectedProductState | null>(null);

  function handleAddProduct(payload: AddProductPayload) {
    console.log("Adicionar ao pedido:", payload);
  }

  return (
    <section id="cardapio" className="py-section">
      <Container>
        <SectionHeading eyebrow="Cardápio" title="Escolha o seu" />

        <div className="mb-6 flex flex-col gap-4">
          <SearchInput value={query} onChange={setQuery} />
          <CategoryFilter value={category} onChange={setCategory} />
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filtered.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                onSelect={(clickedItem, triggerEl) => setSelected({ item: clickedItem, triggerEl })}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-card border border-line bg-surface p-8 text-center text-muted">
            Nenhum item encontrado. Tente outra busca ou categoria.
          </p>
        )}
      </Container>

      {selected && (
        <ProductModal
          key={selected.item.id}
          item={selected.item}
          triggerEl={selected.triggerEl}
          onClose={() => setSelected(null)}
          onAdd={handleAddProduct}
        />
      )}
    </section>
  );
}
