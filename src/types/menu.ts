export type MenuCategory = "burgers" | "combos" | "porcoes" | "bebidas" | "sobremesas";

export type MenuTag = "mais pedido" | "vegetariano" | "picante" | "novo";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  /** Preço em reais (number). Formate com `formatPrice`. */
  price: number;
  /** URL da imagem; `null` renderiza um placeholder. */
  image: string | null;
  tags: MenuTag[];
}
