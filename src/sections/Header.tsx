import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { RESTAURANT } from "../lib/contact";

const links = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <Container className="flex h-(--header-height) items-center justify-between">
        <a href="#top" className="font-display text-2xl font-extrabold uppercase tracking-wide">
          {RESTAURANT.name}
        </a>
        <nav aria-label="Principal" className="flex items-center gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden text-sm text-muted hover:text-cream sm:inline">
              {l.label}
            </a>
          ))}
          <Button href="#cardapio">Ver cardápio</Button>
        </nav>
      </Container>
    </header>
  );
}
