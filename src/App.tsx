import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { MenuSection } from "./sections/MenuSection";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuSection />
      </main>
      <Footer />
    </>
  );
}
