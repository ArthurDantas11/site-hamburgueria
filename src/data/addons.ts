import type { MenuItem } from "../types/menu";

export type AddonId = "bacon" | "salada" | "ovo" | "calabresa" | "queijo";

export interface Addon {
  id: AddonId;
  name: string;
  price: number;
}

export interface SelectedAddon {
  addon: Addon;
  quantity: number;
}

export interface AddProductPayload {
  item: MenuItem;
  addons: SelectedAddon[];
  notes: string;
  total: number;
}

export const MIN_ADDON_QTY = 0;
export const MAX_ADDON_QTY = 5;

export const BURGER_ADDONS: Addon[] = [
  { id: "bacon", name: "Bacon", price: 6.0 },
  { id: "salada", name: "Salada", price: 3.0 },
  { id: "ovo", name: "Ovo", price: 4.0 },
  { id: "calabresa", name: "Calabresa", price: 5.5 },
  { id: "queijo", name: "Queijo", price: 5.0 },
];
