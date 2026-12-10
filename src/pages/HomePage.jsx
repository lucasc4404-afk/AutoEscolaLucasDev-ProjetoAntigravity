import { Header } from '../components/Header/Header';
import { Hero } from '../components/Hero/Hero';
import { About } from '../components/About/About';
import { Services } from '../components/Services/Services';
import { Differentials } from '../components/Differentials/Differentials';
import { CtaBanner } from '../components/CtaBanner/CtaBanner';
import { Testimonials } from '../components/Testimonials/Testimonials';
import { Contact } from '../components/Contact/Contact';
import { Footer } from '../components/Footer/Footer';
import { WhatsAppFloat } from '../components/WhatsAppFloat/WhatsAppFloat';

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentials />
        <CtaBanner />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
