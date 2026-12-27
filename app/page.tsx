'use client';

import Hero from '@/components/hero/Hero';
import { HomepageSections } from '@/components/HomepageSections';
import Navbar from '@/components/navbar/Navbar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main aria-label="Resonex homepage">
        <Hero />
        <HomepageSections />
      </main>
    </>
  );
}
