/** Dados mockados do estabelecimento — substituir pelos reais. */
export const RESTAURANT = {
  name: "Brasa & Pão",
  address: "Rua das Brasas, 123 — Centro, São Paulo/SP",
  hours: [
    { days: "Ter a Qui", time: "18h às 23h" },
    { days: "Sex a Dom", time: "18h às 00h30" },
    { days: "Segunda", time: "Fechado" },
  ],
  whatsappNumber: "5511999999999",
} as const;

export const whatsappLink = (message = "Olá! Quero fazer um pedido."): string =>
  `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`;
