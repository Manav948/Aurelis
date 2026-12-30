'use client';

import { useEffect, useRef, useState } from 'react';
import About from '@/components/about/About';
import CircularCarousel, { type CircularCarouselItem } from '@/components/CircularCarousel';
import Collections from '@/components/collections/Collections';
import Features from '@/components/feature/Features';
import Hero from '@/components/hero/Hero';
import { HomepageSections } from '@/components/HomepageSections';
import Navbar from '@/components/navbar/Navbar';
import Testimonial from '@/components/testimonial/Testimonial';

const CAROUSEL_ITEMS: CircularCarouselItem[] = [
  { src: '/image1.png', alt: 'Resonex Sage Mint headphones', title: 'Sage Mint', subtitle: 'On-Ear Wireless' },
  { src: '/image2.png', alt: 'Resonex Warm Sand headphones', title: 'Warm Sand', subtitle: 'On-Ear Wireless' },
  { src: '/image3.png', alt: 'Resonex Slate Blue headphones', title: 'Slate Blue', subtitle: 'On-Ear Wireless' },
  { src: '/image4.png', alt: 'Resonex Charcoal Black headphones', title: 'Charcoal Black', subtitle: 'On-Ear Wireless' },
  { src: '/image5.png', alt: 'Resonex Obsidian Pro headphones', title: 'Obsidian Pro', subtitle: 'Over-Ear ANC' },
  { src: '/image6.png', alt: 'Resonex Blush Rose headphones', title: 'Blush Rose', subtitle: 'Over-Ear ANC' },
  { src: '/image7.png', alt: 'Resonex Midnight Pro headphones', title: 'Midnight Pro', subtitle: 'Over-Ear Flagship' },
];

export default function HomePage() {
  const carouselSectionRef = useRef<HTMLElement>(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const updateRotation = () => {
      const section = carouselSectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const maxAngle = -360 * ((CAROUSEL_ITEMS.length - 1) / CAROUSEL_ITEMS.length);
      setRotation(progress * maxAngle);
    };

    updateRotation();
    window.addEventListener('scroll', updateRotation, { passive: true });
    window.addEventListener('resize', updateRotation);
    return () => {
      window.removeEventListener('scroll', updateRotation);
      window.removeEventListener('resize', updateRotation);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main aria-label="Resonex homepage">
        <Hero />

        <section
          ref={carouselSectionRef}
          id="showcase"
          aria-label="Circular headphone gallery"
          className="relative h-[220vh] w-full bg-white text-[#0c0f0d]"
        >
          <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden">
            <div className="h-[min(640px,78svh)] w-full">
              <CircularCarousel
                items={CAROUSEL_ITEMS}
                preset="cylinder"
                intro="rise"
                autoplay="off"
                draggable={true}
                snap={true}
                focusOnClick={true}
                rotation={rotation}
                curve={0}
                imageFit="contain"
                cardBackground="#f6f7f5"
                cardWidth={280}
                aspectRatio={0.82}
                gap={32}
                tilt={-3}
                cornerRadius={20}
                fadeColor="#ffffff"
                depthFade={0.42}
                innerShade={0.18}
                captions={true}
              />
            </div>
          </div>
        </section>

        <Features />
        <Collections />
        <About />
        <Testimonial />
        <HomepageSections />
      </main>
    </>
  );
}
