'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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
  const shadowRef = useRef<HTMLDivElement>(null);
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
      if (shadowRef.current) gsap.set(shadowRef.current, { opacity: 1, scaleX: 1 });
      hasEnteredRef.current = true;
      return;
    }

    if (firstSlide) gsap.set(firstSlide, { opacity: 0, y: 120, scale: 0.94 });
    if (secondSlide) gsap.set(secondSlide, { opacity: 0, y: 120, scale: 0.94 });
    if (shadowRef.current) gsap.set(shadowRef.current, { opacity: 0, scaleX: 0.6 });

    const timeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        hasEnteredRef.current = true;
      },
    });

    timeline
      .fromTo('.hero-headline__line', { opacity: 0, y: 36 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
      }, 0.15)
      .fromTo('.hero-description', { opacity: 0, y: 20 }, {
        opacity: 1,
        y: 0,
        duration: 0.65,
      }, 0.45)
      .fromTo('.hero-slider-dots, .hero-socials', { opacity: 0, y: 12 }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
      }, 0.7);

    if (firstSlide) {
      timeline.to(firstSlide, { opacity: 1, y: 0, scale: 1, duration: 1.05 }, 0.2);
    }

    if (shadowRef.current) {
      timeline.to(shadowRef.current, { opacity: 1, scaleX: 1, duration: 0.95 }, 0.3);
      gsap.to(shadowRef.current, {
        scaleX: 0.9,
        opacity: 0.72,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.3,
      });
    }

    gsap.to('.hero-product-stage', {
      y: -10,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.3,
    });
  }, heroRef);

  const transitionToSlide = useCallback((nextIndex: number) => {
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

    gsap.timeline({
      onComplete: () => {
        isTransitioningRef.current = false;
      },
    })
      .to(outgoing, { opacity: 0, y: -85, scale: 0.94, duration: 0.65, ease: 'power2.inOut' }, 0)
      .to(incoming, { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }, 0.18);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (hasEnteredRef.current) transitionToSlide(activeIndexRef.current + 1);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [transitionToSlide]);

  return (
    <section
      className="relative isolate flex min-h-[max(690px,calc(100svh_-_78px))] flex-col justify-between overflow-hidden bg-[#f7f9f7] text-[#0c0f0d] max-[960px]:min-h-[calc(100svh_-_70px)]"
      id="home"
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute z-0 top-[-38%] right-[-14%] aspect-square h-[clamp(560px,76vw,1180px)] w-[clamp(560px,76vw,1180px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(164,212,168,0.82)_0%,rgba(198,229,200,0.62)_58%,rgba(226,241,227,0.42)_76%,rgba(247,249,247,0)_100%)] max-[960px]:top-[-18%] max-[960px]:right-[-28%]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 bottom-[-44%] left-[-8%] aspect-square h-[clamp(460px,64vw,940px)] w-[clamp(460px,64vw,940px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(232,191,189,0.62)_0%,rgba(241,214,212,0.46)_58%,rgba(247,232,231,0.26)_76%,rgba(247,249,247,0)_100%)] max-[960px]:bottom-[-24%] max-[960px]:left-[-24%]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-[min(1440px,calc(100%_-_64px))] flex-1 grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] items-center gap-[clamp(28px,4vw,64px)] pt-[clamp(110px,12vw,148px)] pb-[clamp(24px,4vw,40px)] max-[960px]:grid-cols-1 max-[960px]:justify-items-center max-[960px]:gap-7 max-[960px]:pt-[108px] max-[960px]:text-center max-[800px]:w-[calc(100%_-_40px)] max-[430px]:w-[calc(100%_-_32px)] max-[430px]:pt-24">
        <div className="relative z-10 max-w-[600px] max-[960px]:flex max-[960px]:flex-col max-[960px]:items-center">
          <h1
            id="hero-title"
            className="m-0 flex flex-col items-start font-['Syne',system-ui,sans-serif] text-[clamp(2.4rem,4.4vw,4.35rem)] font-black uppercase leading-[1.12] tracking-[-0.02em] text-[#090b0a] max-[960px]:items-center max-[960px]:text-[clamp(2.1rem,7vw,3.35rem)] max-[430px]:text-[clamp(1.8rem,8.6vw,2.35rem)]"
          >
            <span className="hero-headline__line block">THE FUTURE</span>
            <span className="hero-headline__line block">OF SOUNDS</span>
          </h1>
          <p className="hero-description mt-[clamp(20px,2.4vw,28px)] mb-0 max-w-[440px] text-[clamp(14px,1.05vw,16px)] font-normal leading-[1.6] text-[#343935]">
            Powerful and detailed sound for every monitoring task and for every budget. Focus on
            your mix &ndash; at home, in your studio or during live events.
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="relative flex w-full max-w-[560px] flex-col items-center">
            <div className="hero-product-stage relative aspect-[4/4.2] max-h-[min(560px,64svh)] w-full">
              {HEADPHONE_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    ref={(element) => registerSlideRef(index, element)}
                    className={`absolute inset-0 flex items-center justify-center [will-change:transform,opacity] ${isActive ? 'z-[2] pointer-events-auto' : 'pointer-events-none'}`}
                    aria-hidden={!isActive}
                  >
                    <img
                      className="block size-full select-none object-contain drop-shadow-[0_20px_28px_rgba(12,18,14,0.14)]"
                      src={slide.image}
                      alt={slide.alt}
                      loading="eager"
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      draggable={false}
                    />
                  </div>
                );
              })}

              <div
                ref={shadowRef}
                className="absolute bottom-[2%] left-1/2 h-9 w-[68%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(28,34,30,0.34)_0%,rgba(28,34,30,0.16)_45%,rgba(28,34,30,0)_76%)] blur-[10px]"
                aria-hidden="true"
              />
            </div>

            <div className="hero-slider-dots mt-[22px] inline-flex items-center gap-[10px]" role="tablist" aria-label="Headphone slider controls">
              {HEADPHONE_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.name}`}
                    className={`h-[9px] rounded-full border-0 p-0 transition-[width,background-color] duration-[260ms] hover:bg-[#0c0f0d]/[0.42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-[3px] motion-reduce:transition-none ${isActive ? 'w-7 bg-[#0c0f0d]' : 'w-[9px] bg-[#0c0f0d]/20'}`}
                    onClick={() => transitionToSlide(index)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-[min(1440px,calc(100%_-_64px))] items-center justify-end pb-[clamp(22px,3vw,36px)] max-[960px]:justify-center max-[800px]:w-[calc(100%_-_40px)] max-[430px]:w-[calc(100%_-_32px)]">
        <div className="hero-socials inline-flex items-center gap-5">
          <a className="inline-flex size-7 items-center justify-center text-[#0c0f0d] no-underline transition duration-[180ms] hover:-translate-y-0.5 hover:opacity-[0.68] focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-[3px] motion-reduce:transition-none" href="#facebook" aria-label="Facebook">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
            </svg>
          </a>
          <a className="inline-flex size-7 items-center justify-center text-[#0c0f0d] no-underline transition duration-[180ms] hover:-translate-y-0.5 hover:opacity-[0.68] focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-[3px] motion-reduce:transition-none" href="#instagram" aria-label="Instagram">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a className="inline-flex size-7 items-center justify-center text-[#0c0f0d] no-underline transition duration-[180ms] hover:-translate-y-0.5 hover:opacity-[0.68] focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-[3px] motion-reduce:transition-none" href="#twitter" aria-label="Twitter">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21.5 6.6c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.8-2.4.9-.7-.7-1.7-1.2-2.8-1.2-2.2 0-3.9 1.7-3.9 3.9 0 .3 0 .6.1.9-3.2-.2-6.1-1.7-8-4.1-.3.6-.5 1.2-.5 2 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.9 1.3 3.4 3.1 3.8-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.7 3.6 2.7-1.3 1-3 1.7-4.8 1.7-.3 0-.6 0-.9-.1 1.7 1.1 3.8 1.7 5.9 1.7 7.1 0 11-5.9 11-11v-.5c.8-.5 1.4-1.2 1.9-2z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
