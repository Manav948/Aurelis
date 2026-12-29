'use client';

import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const HEADING_WORDS = [
  { text: 'Less', outline: false, breakAfter: false },
  { text: 'noise.', outline: false, breakAfter: true },
  { text: 'More', outline: true, breakAfter: false },
  { text: 'meaning.', outline: true, breakAfter: false },
] as const;

const INTRO_DESCRIPTION_WORDS =
  "We believe the best technology doesn't ask for your attention. It gives it back. Thoughtful materials, considered form, and sound that lets you feel more of what matters.".split(
    ' '
  );

const PILLARS = [
  {
    number: '01',
    label: 'MATERIALITY',
    title: 'Crafted to disappear.',
    body: 'Featherweight contours, matte acoustic chambers, and soft-touch finishes shaped so you forget the hardware and keep only the music.',
  },
  {
    number: '02',
    label: 'ACOUSTIC TUNING',
    title: 'Clarity without fatigue.',
    body: 'Custom-calibrated drivers tuned across hundreds of studio hours to deliver balanced lows, natural vocals, and effortless spatial depth.',
  },
  {
    number: '03',
    label: 'LONGEVITY',
    title: 'Built for everyday rituals.',
    body: 'Reliable all-day endurance, intuitive controls, and timeless monochrome design made to stay with you year after year.',
  },
] as const;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAPContext(() => {
    if (prefersReducedMotion) {
      gsap.set('.about-word-heading, .about-word-desc, .about-pillar-title-word, .about-pillar-body-word, .about-reveal', {
        opacity: 1,
        y: 0,
        yPercent: 0,
      });
      return;
    }

    // 1. Masked word-by-word reveal for main headline
    gsap.fromTo(
      '.about-word-heading',
      { yPercent: 112, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.78,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#about-heading',
          start: 'top 82%',
          once: true,
        },
      }
    );

    // 2. Scroll-scrubbed word-by-word reveal for intro description
    gsap.fromTo(
      '.about-word-desc',
      { opacity: 0.18, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-intro-desc',
          start: 'top 86%',
          end: 'bottom 52%',
          scrub: 0.55,
        },
      }
    );

    // 3. Per-pillar word-by-word title & scrubbed body reveals
    const pillarBlocks = gsap.utils.toArray<HTMLElement>('.about-pillar');
    pillarBlocks.forEach((pillar) => {
      const titleWords = pillar.querySelectorAll('.about-pillar-title-word');
      const bodyWords = pillar.querySelectorAll('.about-pillar-body-word');
      const bodyWrap = pillar.querySelector('.about-pillar-body');

      gsap.fromTo(
        titleWords,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pillar,
            start: 'top 80%',
            once: true,
          },
        }
      );

      if (bodyWrap) {
        gsap.fromTo(
          bodyWords,
          { opacity: 0.18, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bodyWrap,
              start: 'top 86%',
              end: 'bottom 54%',
              scrub: 0.55,
            },
          }
        );
      }
    });

    // 4. Subtle fade-up for kickers, links, and closing signature
    const blocks = gsap.utils.toArray<HTMLElement>('.about-reveal');
    blocks.forEach((block) => {
      gsap.fromTo(
        block,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, sectionRef);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-[100px] grid grid-cols-2 items-start bg-[#191a16] text-[#f3f3ed] max-[900px]:grid-cols-1"
    >
      {/* Left column: stays stuck while the right column scrolls, then releases naturally */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#191a16] max-[900px]:relative max-[900px]:h-[64svh]">
        <img
          src="/about-editorial.jpg"
          alt="Matte black Resonex headphones resting on a dark slate stone plinth"
          loading="lazy"
          className="block size-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(25,26,22,0)_72%,rgba(25,26,22,0.75)_100%)] max-[900px]:bg-[linear-gradient(180deg,rgba(25,26,22,0)_65%,rgba(25,26,22,0.85)_100%)]"
        />
      </div>

      {/* Right column: scrolls vertically past the sticky image */}
      <div className="flex flex-col px-[clamp(36px,7vw,120px)] max-[900px]:px-8 max-[640px]:px-6">
        {/* Intro philosophy panel */}
        <div className="flex min-h-[100svh] flex-col items-start justify-center py-[clamp(64px,8vw,110px)] max-[900px]:min-h-0 max-[900px]:py-16">
          <p className="about-reveal mb-7 flex items-center gap-2.5 font-mono text-[9px] font-medium uppercase leading-[1.5] tracking-[0.16em] text-[#9b9d92]">
            <span className="size-1.5 shrink-0 rounded-full bg-[#a5b36b]" aria-hidden="true" />
            OUR PHILOSOPHY
          </p>

          <h2
            id="about-heading"
            className="m-0 text-[clamp(3rem,5.8vw,6rem)] font-bold uppercase leading-[0.88] tracking-[-0.075em] text-[#f3f3ed]"
          >
            {HEADING_WORDS.map(({ text, outline, breakAfter }) => (
              <span key={text}>
                <span className="mr-[0.16em] inline-block overflow-hidden pb-[0.06em] align-bottom">
                  <span
                    className={`about-word-heading inline-block will-change-transform ${
                      outline
                        ? 'not-italic text-transparent [-webkit-text-stroke:1px_#999b8c]'
                        : ''
                    }`}
                  >
                    {text}
                  </span>
                </span>
                {breakAfter && <br />}
              </span>
            ))}
          </h2>

          <p className="about-intro-desc mt-[30px] mb-0 max-w-[420px] text-[14px] leading-[1.9] text-[#d0d1c8]">
            {INTRO_DESCRIPTION_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="about-word-desc mr-[0.28em] inline-block will-change-[transform,opacity]"
              >
                {word}
              </span>
            ))}
          </p>

          <a
            href="#journal"
            className="about-reveal mt-8 inline-flex items-center gap-4 border-b border-[#5e6055] pb-[9px] text-[11px] font-semibold text-[#f3f3ed] no-underline transition-[gap] duration-200 hover:gap-[23px] motion-reduce:transition-none"
          >
            The Resonex point of view <ArrowRight size={16} />
          </a>
        </div>

        {/* Scrolling story chapters */}
        <div className="border-t border-[#2d2f28]">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="about-pillar flex min-h-[58svh] flex-col justify-center border-b border-[#2d2f28] py-[clamp(48px,7vw,92px)] max-[900px]:min-h-0 max-[900px]:py-12"
            >
              <span className="about-reveal mb-5 font-mono text-[10px] tracking-[0.16em] text-[#a5b36b]">
                {pillar.number} / {pillar.label}
              </span>

              <h3 className="m-0 text-[clamp(1.9rem,3.4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#f3f3ed]">
                {pillar.title.split(' ').map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom"
                  >
                    <span className="about-pillar-title-word inline-block will-change-transform">
                      {word}
                    </span>
                  </span>
                ))}
              </h3>

              <p className="about-pillar-body mt-5 mb-0 max-w-[420px] text-[14px] leading-[1.85] text-[#c7c8be]">
                {pillar.body.split(' ').map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="about-pillar-body-word mr-[0.28em] inline-block will-change-[transform,opacity]"
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>

        {/* Closing signature before releasing the sticky image */}
        <div className="about-reveal flex flex-col items-start justify-center py-[clamp(64px,8vw,104px)]">
          <span className="font-mono text-[9px] tracking-[0.16em] text-[#85877a]">
            DESIGNED FOR THE WAY YOU LISTEN.
          </span>
        </div>
      </div>
    </section>
  );
}
