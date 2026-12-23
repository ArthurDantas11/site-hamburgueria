import type { MenuCategory, MenuItem } from "../types/menu";

export const CATEGORY_LABELS: Record<MenuCategory, string> = {
  burgers: "Burgers",
  combos: "Combos",
  porcoes: "Porções",
  bebidas: "Bebidas",
  sobremesas: "Sobremesas",
};

export const menuItems: MenuItem[] = [
  {
    id: "classico-brasa",
    name: "Clássico Brasa",
    category: "burgers",
    description:
      "Blend 160g, queijo prato, alface, tomate e maionese da casa no pão brioche.",
    price: 32.9,
    image: null,
    tags: ["mais pedido"],
  },
  {
    id: "bacon-ember",
    name: "Bacon Ember",
    category: "burgers",
    description:
      "Blend 160g, cheddar, bacon crocante e molho barbecue defumado.",
    price: 38.9,
    image: null,
    tags: ["mais pedido"],
  },
  {
    id: "duplo-amber",
    name: "Duplo Âmbar",
    category: "burgers",
    description:
      "Dois blends 120g, cheddar duplo, cebola caramelizada e picles.",
    price: 42.9,
    image: null,
    tags: [],
  },
  {
    id: "fogo-vivo",
    name: "Fogo Vivo",
    category: "burgers",
    description: "Blend 160g, pepper jack, jalapeño e maionese de chipotle.",
    price: 37.9,
    image: null,
    tags: ["picante", "novo"],
  },
  {
    id: "horta-grelhada",
    name: "Horta Grelhada",
    category: "burgers",
    description:
      "Burger de grão-de-bico e cogumelos, rúcula, tomate seco e maionese de ervas.",
    price: 34.9,
    image: null,
    tags: ["vegetariano"],
  },
  {
    id: "combo-classico",
    name: "Combo Clássico",
    category: "combos",
    description: "Clássico Brasa + batata média + refrigerante lata.",
    price: 49.9,
    image: null,
    tags: ["mais pedido"],
  },
  {
    id: "combo-casal",
    name: "Combo Casal",
    category: "combos",
    description: "2 burgers à escolha + batata grande + 2 refrigerantes.",
    price: 89.9,
    image: null,
    tags: [],
  },
  {
    id: "batata-rustica",
    name: "Batata Rústica",
    category: "porcoes",
    description:
      "Batatas com casca, alecrim e sal defumado. Acompanha molho da casa.",
    price: 22.9,
    image: null,
    tags: ["vegetariano"],
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    category: "porcoes",
    description: "Anéis de cebola empanados e crocantes com molho barbecue.",
    price: 24.9,
    image: null,
    tags: ["vegetariano"],
  },
  {
    id: "refri-lata",
    name: "Refrigerante lata",
    category: "bebidas",
    description: "Coca-Cola, Guaraná ou Sprite 350ml.",
    price: 7.0,
    image: null,
    tags: ["vegetariano"],
  },
  {
    id: "limonada-hortela",
    name: "Limonada com hortelã",
    category: "bebidas",
    description: "Limão siciliano, hortelã fresca e gelo. 400ml.",
    price: 12.0,
    image: null,
    tags: ["vegetariano", "novo"],
  },
  {
    id: "brownie-sorvete",
    name: "Brownie com sorvete",
    category: "sobremesas",
    description:
      "Brownie quente de chocolate meio amargo com sorvete de creme.",
    price: 19.9,
    image: null,
    tags: ["vegetariano"],
  },
];
