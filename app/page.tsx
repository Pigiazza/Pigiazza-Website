import { Navbar } from '@/components/Navbar';
import { Motion } from '@/components/Motion';
import { BuildIntro } from '@/components/BuildIntro';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Work } from '@/components/sections/Work';
import { Services } from '@/components/sections/Services';
import { Faq } from '@/components/sections/Faq';
import { Tools } from '@/components/sections/Tools';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Services />
        <Faq />
        <Tools />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <BuildIntro />
    </>
  );
}
