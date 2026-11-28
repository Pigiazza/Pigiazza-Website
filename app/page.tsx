import { Dock } from '@/components/Dock';
import { Motion } from '@/components/Motion';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Work } from '@/components/sections/Work';
import { Services } from '@/components/sections/Services';
import { Tools } from '@/components/sections/Tools';
import { Footer } from '@/components/sections/Footer';

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Work />
        <Services />
        <Tools />
      </main>
      <Footer />
      <Dock />
      <Motion />
    </>
  );
}
