'use client';

import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import Navbar from '@/components/site/navbar';
import Hero from '@/components/site/hero';
import About from '@/components/site/about';
import Products from '@/components/site/products';
import WhyChooseUs from '@/components/site/why-choose-us';
import GlobalExport from '@/components/site/global-export';
import ExportProcess from '@/components/site/export-process';
import Sustainability from '@/components/site/sustainability';
import CTA from '@/components/site/cta';
import Contact from '@/components/site/contact';
import Footer from '@/components/site/footer';

export default function Home() {
  useScrollReveal();

  return (
    <main className="relative bg-background">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <GlobalExport />
      <ExportProcess />
      <Sustainability />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
