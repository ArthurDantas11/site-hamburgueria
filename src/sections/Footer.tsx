import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { RESTAURANT, whatsappLink } from "../lib/contact";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-line bg-surface py-section">
      <Container className="grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-3xl font-extrabold">{RESTAURANT.name}</h2>
          <p className="mt-3 text-muted">{RESTAURANT.address}</p>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-bold text-amber">Horários</h3>
          <ul className="space-y-1 text-muted">
            {RESTAURANT.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-cream">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-bold text-amber">Peça agora</h3>
          <Button href={whatsappLink()} variant="whatsapp" size="lg" target="_blank" rel="noreferrer">
            Chamar no WhatsApp
          </Button>
        </div>
      </Container>
      <Container className="mt-10 text-sm text-muted">
        © {new Date().getFullYear()} {RESTAURANT.name}. Todos os direitos reservados.
      </Container>
    </footer>
  );
}
