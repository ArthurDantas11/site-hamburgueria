import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { whatsappLink } from "../lib/contact";

export function Hero() {
  return (
    <section id="top" className="pt-(--header-height)">
      <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber">Hamburgueria artesanal</p>
          <h1 className="text-6xl font-extrabold leading-[0.9] sm:text-7xl lg:text-8xl">
            Feito na <span className="text-ember">brasa</span>. Pedido em segundos.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Blend próprio, pão fresco todo dia e ingredientes de verdade. Escolha seu burger e peça pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#cardapio" size="lg">Ver cardápio</Button>
            <Button href={whatsappLink()} variant="outline" size="lg" target="_blank" rel="noreferrer">
              Pedir no WhatsApp
            </Button>
          </div>
        </div>

        {/* Espaço reservado para a imagem principal: troque pelo <img> do burger */}
        <div
          role="img"
          aria-label="Espaço reservado para foto principal do hambúrguer"
          className="flex aspect-[4/3] items-center justify-center rounded-card border border-dashed border-line bg-gradient-to-br from-ember/30 via-surface to-amber/20 font-display text-3xl uppercase tracking-widest text-muted"
        >
          Imagem principal
        </div>
      </Container>
    </section>
  );
}
