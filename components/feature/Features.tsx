'use client';

import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const FEATURES = [
  ['01', 'Adaptive noise control', 'Your world, on your terms.'],
  ['02', 'Balanced by design', 'Rich detail. Natural clarity.'],
  ['03', 'All-day listening', 'Up to 40 hours of battery life.'],
] as const;

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const expandWrapRef = useRef<HTMLDivElement>(null);
  const expandFrameRef = useRef<HTMLDivElement>(null);
  const expandImageRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAPContext(() => {
    const frame = expandFrameRef.current;
    const image = expandImageRef.current;
    const triggerWrap = expandWrapRef.current;
    const overlay = overlayRef.current;

    if (!frame || !image || !triggerWrap) return;

    if (prefersReducedMotion) {
      gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0% round 24px)' });
      gsap.set(image, { scale: 1 });
      if (overlay) gsap.set(overlay, { opacity: 1, y: 0 });
      return;
    }

    // Subtle entrance for editorial copy & feature rows
    gsap.fromTo(
      '.feature-reveal',
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      }
    );

    // Scroll-expand animation on the AirPods showcase frame
    const expandTl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerWrap,
        start: 'top 82%',
        end: 'center 42%',
        scrub: 0.85,
      },
    });

    expandTl
      .fromTo(
        frame,
        {
          clipPath: 'inset(6% 18% 6% 18% round 32px)',
          scale: 0.94,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          scale: 1,
          ease: 'none',
        },
        0
      )
      .fromTo(
        image,
        { scale: 1.14 },
        { scale: 1, ease: 'none' },
        0
      );

    if (overlay) {
      expandTl.fromTo(
        overlay,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, ease: 'none' },
        0.35
      );
    }
  }, sectionRef);

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-[100px] overflow-hidden bg-[#f4f4f0] px-[max(32px,calc((100vw_-_1360px)/2))] py-[clamp(72px,9vw,138px)] text-[#24251f] max-[640px]:px-5 max-[640px]:py-[70px]"
    >
      {/* Top editorial text row — preserving the original typography & copy style */}
      <div className="grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-end gap-[clamp(36px,6vw,96px)] max-[900px]:grid-cols-1 max-[900px]:items-start max-[900px]:gap-10">
        <div>
          <h2
            id="features-heading"
            className="feature-reveal m-0 text-[clamp(3rem,6.5vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.075em] text-[#171812]"
          >
            Powerful sound.
            <br />
            <em className="not-italic text-transparent [-webkit-text-stroke:1px_#74766b]">
              Anywhere.
            </em>
          </h2>
          <p className="feature-reveal mt-7 mb-0 max-w-[400px] text-sm leading-[1.85] text-[#6d6f66]">
            From your first track of the morning to the last train home, hear every layer exactly
            as it was meant to be heard.
          </p>
          <a
            href="#collections"
            className="feature-reveal mt-[27px] inline-flex items-center gap-4 border-b border-[#aeb09f] pb-[9px] text-[11px] font-semibold text-[#24251f] no-underline transition-[gap] duration-200 hover:gap-[23px] motion-reduce:transition-none"
          >
            Explore the technology <ArrowRight size={16} />
          </a>
        </div>

        {/* Numbered feature list */}
        <ul className="m-0 list-none border-t border-[#d8d9d1] p-0">
          {FEATURES.map(([number, title, detail]) => (
            <li
              key={number}
              className="feature-reveal group grid grid-cols-[32px_1fr_18px] items-center gap-[14px] border-b border-[#d8d9d1] py-[19px] transition-colors duration-200 hover:border-[#aeb09f]"
            >
              <span className="font-mono text-[10px] text-[#929488]">{number}</span>
              <div className="grid gap-[5px]">
                <strong className="text-[13px] font-semibold text-[#1c1d18]">{title}</strong>
                <small className="text-[11px] text-[#85877c]">{detail}</small>
              </div>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="text-[#77796f] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1c1d18] motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Creative Scroll-Expand AirPods visual stage */}
      <div
        ref={expandWrapRef}
        className="relative mt-[clamp(44px,6vw,78px)] w-full"
      >
        <div
          ref={expandFrameRef}
          className="relative mx-auto h-[clamp(340px,54vw,660px)] w-full overflow-hidden rounded-[20px] bg-[#c9cbc8] shadow-[0_24px_60px_rgba(24,25,21,0.08)] will-change-[clip-path,transform]"
        >
          <img
            ref={expandImageRef}
            src="/airpods.jpg"
            alt="Minimal white and black wireless earbuds and charging cases"
            loading="lazy"
            className="block size-full object-cover object-center will-change-transform"
          />

          {/* Subtle vignette for crisp overlay legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,20,16,0.06)_0%,rgba(18,20,16,0)_38%,rgba(18,20,16,0.34)_100%)]"
          />

          {/* Floating audio lab controls & specs */}
          <div
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 flex flex-col justify-between p-[clamp(20px,3vw,38px)]"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/75 px-3.5 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#1f201b] backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#7aa33e]" aria-hidden="true" />
                TRUE WIRELESS · DUAL FINISH
              </span>
            </div>

            <div className="flex items-end justify-between gap-4 max-[520px]:flex-col max-[520px]:items-start">

              <div className="grid gap-1 text-right text-white max-[520px]:text-left">

                <span className="font-mono text-[8px] tracking-[0.14em] text-white/85 uppercase">
                  HIGH-RESOLUTION AUDIO
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

