'use client';

import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const COLLECTION_ITEMS = [
  { name: 'Studio One', category: 'On-Ear Wireless', price: '$249', image: '/1.jpg', tone: 'warm', aspect: '736 / 1104' },
  { name: 'Studio Max', category: 'Over-Ear ANC · Case', price: '$379', image: '/2.jpg', tone: 'cool', aspect: '736 / 1093' },
  { name: 'Air Buds Pro', category: 'True Wireless · Noir', price: '$199', image: '/3.jpg', tone: 'light', aspect: '736 / 1104' },
  { name: 'Apex Quiet', category: 'Flagship Over-Ear', price: '$399', image: '/4.jpg', tone: 'warm', aspect: '736 / 981' },
  { name: 'Pulse Lite', category: 'Wireless Studio', price: '$169', image: '/5.jpg', tone: 'cool', aspect: '687 / 1024' },
  { name: 'Obsidian Pods', category: 'Acoustic Earbuds', price: '$229', image: '/6.jpg', tone: 'light', aspect: '736 / 1107' },
  { name: 'Ivory Edition', category: 'True Wireless · Gold', price: '$249', image: '/7.jpg', tone: 'warm', aspect: '736 / 980' },
  { name: 'Cloud Buds', category: 'Compact Wireless', price: '$179', image: '/8.jpg', tone: 'cool', aspect: '736 / 736' },
] as const;

const HEADING_WORDS = [
  { text: 'Elite', outline: false },
  { text: 'tech', outline: false },
  { text: 'collection', outline: true },
] as const;

const DESCRIPTION_WORDS =
  'Eight signature silhouettes crafted for pure acoustic depth, effortless comfort, and quiet confidence everywhere you listen.'.split(
    ' '
  );

export default function Collections() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAPContext(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;

    if (!section || !track) return;

    if (prefersReducedMotion) {
      gsap.set('.col-word-heading, .col-word-desc, .col-reveal', {
        opacity: 1,
        y: 0,
        yPercent: 0,
      });
      if (progressBar) gsap.set(progressBar, { scaleX: 1 });
      return;
    }

    // 1. Word-by-word masked reveal for title
    gsap.fromTo(
      '.col-word-heading',
      { yPercent: 112, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      }
    );

    // 2. Word-by-word scroll-scrubbed reveal for description
    gsap.fromTo(
      '.col-word-desc',
      { opacity: 0.2, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.col-desc-wrap',
          start: 'top 86%',
          end: 'bottom 58%',
          scrub: 0.55,
        },
      }
    );

    // 3. Kicker & CTA reveal
    gsap.fromTo(
      '.col-reveal',
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      }
    );

    // 4. Pinned horizontal scroll through all 8 collection cards
    const getScrollDistance = () => {
      const containerWidth = track.parentElement?.clientWidth ?? window.innerWidth;
      return Math.max(0, track.scrollWidth - containerWidth);
    };

    const horizontalTween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(getScrollDistance(), window.innerHeight * 0.9)}`,
        pin: true,
        scrub: 0.85,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    if (progressBar) {
      gsap.fromTo(
        progressBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(getScrollDistance(), window.innerHeight * 0.9)}`,
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        }
      );
    }

    return () => {
      horizontalTween.kill();
    };
  }, sectionRef);

  return (
    <section
      ref={sectionRef}
      id="collections"
      aria-labelledby="collections-heading"
      className="relative scroll-mt-[100px] flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#e8e9e3] py-[clamp(28px,3.6vw,48px)] text-[#24251f]"
    >
      {/* Header row */}
      <div className="mx-auto mb-[clamp(22px,3vw,34px)] flex w-full max-w-[1440px] items-end justify-between gap-8 px-[max(32px,4vw)] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-5 max-[640px]:px-5">
        <div>
          <p className="col-reveal mb-5 flex items-center gap-2.5 font-mono text-[9px] font-medium uppercase leading-[1.5] tracking-[0.16em] text-[#77796f]">
            <span className="size-1.5 shrink-0 rounded-full bg-[#a5b36b]" aria-hidden="true" />
            CURATED FOR YOUR EVERYDAY
          </p>

          <h2
            id="collections-heading"
            className="m-0 text-[clamp(2.5rem,5.2vw,5.2rem)] font-bold uppercase leading-[0.88] tracking-[-0.075em] text-[#171812]"
          >
            {HEADING_WORDS.map(({ text, outline }) => (
              <span
                key={text}
                className="mr-[0.16em] inline-block overflow-hidden pb-[0.06em] align-bottom"
              >
                <span
                  className={`col-word-heading inline-block will-change-transform ${outline
                    ? 'not-italic text-transparent [-webkit-text-stroke:1px_#74766b]'
                    : ''
                    }`}
                >
                  {text}
                </span>
              </span>
            ))}
          </h2>

          <p className="col-desc-wrap mt-5 mb-0 max-w-[460px] text-sm leading-[1.75] text-[#4c4e46]">
            {DESCRIPTION_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="col-word-desc mr-[0.26em] inline-block will-change-[transform,opacity]"
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        <div className="col-reveal flex shrink-0 flex-col items-end gap-4 max-[760px]:items-start">
          <a
            href="#shop"
            className="inline-flex items-center gap-4 border-b border-[#aeb09f] pb-[9px] text-[11px] font-semibold text-[#24251f] no-underline transition-[gap] duration-200 hover:gap-[23px] motion-reduce:transition-none"
          >
            View all products <ArrowRight size={16} />
          </a>
          <span className="font-mono text-[9px] tracking-[0.14em] text-[#77796f] uppercase">
            SCROLL TO EXPLORE · 01 — 0{COLLECTION_ITEMS.length}
          </span>
        </div>
      </div>

      {/* Horizontal scrolling gallery track */}
      <div id="shop" className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-[clamp(36px,6vw,46px)] px-[max(32px,calc((100vw_-_1376px)/2))] will-change-transform max-[640px]:px-5"
        >
          {COLLECTION_ITEMS.map((product) => (
            <article
              key={product.image}
              className="group min-w-0 w-fit shrink-0"
            >
              <div
                style={{ aspectRatio: product.aspect }}
                className={
                  'relative h-[clamp(440px,64svh,640px)] w-auto overflow-hidden ' +
                  (product.tone === 'warm'
                    ? 'bg-[#e2e0d8]'
                    : product.tone === 'cool'
                      ? 'bg-[#d9dbd7]'
                      : 'bg-[#f4f4f0]')
                }
              >
                <img
                  className="block size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05] motion-reduce:transition-none"
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                />
                <span className="absolute bottom-[15px] left-4 flex translate-y-[5px] items-center gap-2 font-mono text-[8px] tracking-[0.1em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 max-[640px]:translate-y-0 max-[640px]:opacity-100 motion-reduce:transition-none">
                  DISCOVER PRODUCT <ArrowUpRight size={13} />
                </span>
              </div>
              <div className="flex justify-between gap-3 px-px pt-[17px]">
                <div>
                  <h3 className="mb-[6px] text-sm font-semibold">{product.name}</h3>
                  <p className="m-0 text-[11px] text-[#77796f]">{product.category}</p>
                </div>
                <span className="text-xs">{product.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Subtle horizontal scroll progress indicator */}
      <div className="mx-auto mt-[clamp(24px,3vw,36px)] w-full max-w-[1440px] px-[max(32px,4vw)] max-[640px]:px-5">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#c9cbc1]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#171812] will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}

