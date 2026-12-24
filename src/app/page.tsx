import { About } from '@/components/site/about';
import { Capabilities } from '@/components/site/capabilities';
import { Contact } from '@/components/site/contact';
import { Experience } from '@/components/site/experience';
import { Footer } from '@/components/site/footer';
import { Hero } from '@/components/site/hero';
import { Projects } from '@/components/site/projects';
import { Writing } from '@/components/site/writing';
import { JsonLd } from '@/components/json-ld';
import { homeJsonLd } from '@/lib/structured-data';

// Re-render hourly so new posts show up on their own.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <main id='main-content' tabIndex={-1} className='outline-none'>
        <Hero />
        <Capabilities />
        <Projects />
        <Experience />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
