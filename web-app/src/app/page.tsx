import Hero from '@/components/home/Hero';
import Services from '@/components/home/Services';
import About from '@/components/home/About';
import Pricing from '@/components/home/Pricing';
import Portfolio from '@/components/home/Portfolio';
import Contact from '@/components/home/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <About />
      <Pricing />
      <Portfolio />
      <Contact />
    </main>
  );
}
