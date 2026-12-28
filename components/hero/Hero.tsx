'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import PreOrder from '../PreOrder'
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const HEADPHONE_SLIDES = [
  {
    id: 'obsidian',
    name: 'Obsidian Black',
    image: '/headphone1.png',
    alt: 'Matte black over-ear wireless headphones',
  },
  {
    id: 'pearl',
    name: 'Cloud Silver',
    image: '/headphone2.png',
    alt: 'White silver over-ear wireless headphones',
  },
] as const;

const SLIDE_INTERVAL_MS = 3800;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const activeIndexRef = useRef(0);
  const hasEnteredRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const registerSlideRef = useCallback((index: number, element: HTMLDivElement | null) => {
    slideRefs.current[index] = element;
  }, []);

  useGSAPContext(() => {
    const firstSlide = slideRefs.current[0];
    const secondSlide = slideRefs.current[1];

    if (prefersReducedMotion) {
      if (firstSlide) gsap.set(firstSlide, { opacity: 1, y: 0, scale: 1 });
      if (secondSlide) gsap.set(secondSlide, { opacity: 0, y: 0, scale: 1 });
      if (glowRef.current) gsap.set(glowRef.current, { opacity: 1, scale: 1 });
      hasEnteredRef.current = true;
      return;
    }

    if (firstSlide) gsap.set(firstSlide, { opacity: 0, y: 120, scale: 0.94 });
    if (secondSlide) gsap.set(secondSlide, { opacity: 0, y: 120, scale: 0.94 });
    if (glowRef.current) gsap.set(glowRef.current, { opacity: 0, scale: 0.78 });

    const timeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        hasEnteredRef.current = true;
      },
    });


    const headlineLines = gsap.utils.toArray(
      '.hero-headline__line'
    );

    gsap.set(headlineLines, {
      rotationX: 90,
      transformOrigin: '50% 50%',
      opacity: 0,
    });

    timeline.to(
      headlineLines,
      {
        rotationX: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      },
      0.2
    );

    if (glowRef.current) {
      timeline.to(glowRef.current, { opacity: 1, scale: 1, duration: 1.05 }, 0.1);
    }

    if (firstSlide) {
      timeline.to(firstSlide, { opacity: 1, y: 0, scale: 1, duration: 1.05 }, 0.16);
    }

    timeline.fromTo(
      '.hero-description, .hero-cta, .hero-slider-dots',
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
      0.52
    );

    gsap.to('.hero-product-stage', {
      y: -10,
      duration: 2.9,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.3,
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.06,
        opacity: 0.88,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.3,
      });
    }
  }, heroRef);

  const transitionToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + HEADPHONE_SLIDES.length) % HEADPHONE_SLIDES.length;
      const current = activeIndexRef.current;
      if (normalized === current || isTransitioningRef.current) return;

      const outgoing = slideRefs.current[current];
      const incoming = slideRefs.current[normalized];

      if (prefersReducedMotion || !outgoing || !incoming) {
        if (outgoing) gsap.set(outgoing, { opacity: 0, y: 0, scale: 1 });
        if (incoming) gsap.set(incoming, { opacity: 1, y: 0, scale: 1 });
        activeIndexRef.current = normalized;
        setActiveIndex(normalized);
        return;
      }

      isTransitioningRef.current = true;
      activeIndexRef.current = normalized;
      setActiveIndex(normalized);
      gsap.killTweensOf([outgoing, incoming]);
      gsap.set(incoming, { opacity: 0, y: 95, scale: 0.94 });

      gsap
        .timeline({
          onComplete: () => {
            isTransitioningRef.current = false;
          },
        })
        .to(outgoing, { opacity: 0, y: -85, scale: 0.94, duration: 0.65, ease: 'power2.inOut' }, 0)
        .to(incoming, { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }, 0.18);
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (hasEnteredRef.current) transitionToSlide(activeIndexRef.current + 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [transitionToSlide]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Resonex featured headphones"
      className="relative isolate h-[100svh] min-h-[600px] max-h-[860px] w-full overflow-hidden bg-[#ffffff] text-[#0c0f0d] max-[720px]:flex max-[720px]:h-auto max-[720px]:max-h-none max-[720px]:min-h-[100svh] max-[720px]:flex-col max-[720px]:justify-between max-[720px]:px-5 max-[720px]:pt-20 max-[720px]:pb-8"
    >
      {/* Centered soft green glow behind the headphones (no background text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div
          ref={glowRef}
          className="aspect-square w-[clamp(860px,92vw,620px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(148,238,104,0.72)_0%,rgba(176,244,138,0.44)_36%,rgba(216,250,196,0.18)_62%,rgba(255,255,255,0)_78%)] blur-[28px]"
        />
      </div>

      {/* Full-height centered headphone stage overlapping the same frame */}
      <div className="pointer-events-none absolute inset-x-0 top-[7%] bottom-[9%] z-10 flex items-center justify-center max-[720px]:static max-[720px]:my-4 max-[720px]:flex-1">
        <div className="hero-product-stage pointer-events-auto relative h-full max-h-[680px] w-[min(92vw,700px)] max-[720px]:h-[340px] max-[720px]:w-full max-[430px]:h-[290px]">
          {HEADPHONE_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                ref={(element) => registerSlideRef(index, element)}
                className={`absolute inset-0 flex items-center justify-center [will-change:transform,opacity] ${isActive ? 'z-[2] pointer-events-auto' : 'z-0 pointer-events-none'
                  }`}
                aria-hidden={!isActive}
              >
                <img
                  className="block size-full select-none object-contain drop-shadow-[0_26px_34px_rgba(20,44,16,0.18)]"
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  draggable={false}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom-left overlay: 600 / + Available card & description */}
      <div className="absolute bottom-[8.5%] left-[5%] z-20 flex flex-col items-start gap-6 max-[720px]:static max-[720px]:mt-4 max-[720px]:items-center max-[720px]:gap-4 max-[720px]:text-center">

        <h1 className="m-0 flex flex-col items-start font-['Unbounded','Syne',system-ui,sans-serif] text-[clamp(2rem,2.5vw,4.35rem)] font-black uppercase leading-[1.12] tracking-[-0.02em] text-[#090b0a] max-[960px]:items-center max-[960px]:text-[clamp(2.1rem,7vw,3.35rem)] max-[430px]:text-[clamp(1.8rem,8.6vw,2.35rem)]">

          <span className="hero-headline__line block">THE</span>
          <span className="hero-headline__line block">FUTURE</span>
          <span className="hero-headline__line block">OF</span>
          <span className="hero-headline__line block">SOUNDS</span>

        </h1>


        <p className="hero-description m-0 max-w-[330px] text-[clamp(14px,1.08vw,16px)] font-normal leading-[1.45] text-[#111613]">
          <span className='hero-description'>From </span>
          <span className='hero-description'>focused </span>
          <span className='hero-description'>work </span>
          <span className='hero-description'>sessions </span>
          <span className='hero-description'>to </span>
          <span className='hero-description'>late-night </span>
          <span className='hero-description'>music </span>
          <span className='hero-description'>moments, </span>
          <span className='hero-description'>our </span>
          <span className='hero-description'>headphones </span>
          <span className='hero-description'>adapt </span>
          <span className='hero-description'>to </span>
          <span className='hero-description'>your </span>
          <span className='hero-description'>lifestyle</span>
        </p>
      </div>

      {/* Bottom-right overlay: Pre-order Now pill button */}
      <div className="absolute right-[5%] bottom-[9.5%] z-20 max-[720px]:static max-[720px]:mt-5 max-[720px]:flex max-[720px]:justify-center">
        <a
          href="#collections"
          className="hero-cta group inline-flex h-[58px] items-center gap-3.5   px-8 text-[17px] font-medium text-[#0c0f0d] no-underline"
        >
          <PreOrder />
        </a>
      </div>

      {/* Subtle bottom-center slider dots */}
      <div
        className="hero-slider-dots absolute bottom-[4%] left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2.5 max-[720px]:static max-[720px]:mt-5 max-[720px]:translate-x-0 max-[720px]:justify-center"
        role="tablist"
        aria-label="Headphone slider controls"
      >
        {HEADPHONE_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${slide.name}`}
              onClick={() => transitionToSlide(index)}
              className={`h-[8px] cursor-pointer rounded-full border-0 p-0 transition-[width,background-color] duration-[260ms] hover:bg-[#0c0f0d]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#4ca82e] motion-reduce:transition-none ${isActive ? 'w-7 bg-[#0c0f0d]' : 'w-[8px] bg-[#0c0f0d]/20'
                }`}
            />
          );
        })}
      </div>
    </section>
  );
}
