'use client';

import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const QUOTE_WORDS = [
  { text: 'It', outline: false },
  { text: 'feels', outline: false },
  { text: 'like', outline: false },
  { text: 'hearing', outline: false },
  { text: 'my', outline: false },
  { text: 'favorite', outline: false },
  { text: 'album', outline: false },
  { text: 'for', outline: true },
  { text: 'the', outline: true },
  { text: 'first', outline: true },
  { text: 'time', outline: true },
  { text: 'again.', outline: true },
] as const;

const JOURNAL_HEADING_WORDS = [
  { text: 'In', outline: false },
  { text: 'good', outline: false },
  { text: 'company.', outline: true },
] as const;

const JOURNAL_STORIES = [
  {
    date: 'FIELD NOTES · 04.18.26',
    title: 'The art of hearing more',
    excerpt: 'Inside our anechoic chamber and how silence shapes every frequency we tune.',
    readTime: '4 MIN READ',
    image:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85',
  },
  {
    date: 'DESIGN JOURNAL · 03.29.26',
    title: 'Made for the in-between',
    excerpt: 'Designing quiet companions for commutes, late-night desks, and open air.',
    readTime: '5 MIN READ',
    image:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=85',
  },
] as const;

export default function Testimonial() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const quoteSectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const journalRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAPContext(() => {
    if (prefersReducedMotion) {
      gsap.set(
        '.testimonial-word, .testimonial-mark, .testimonial-meta, .testimonial-star, .journal-word, .journal-card-media, .journal-card-copy, .journal-reveal',
        {
          opacity: 1,
          scale: 1,
          y: 0,
          yPercent: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          clipPath: 'inset(0% 0% 0% 0%)',
        }
      );
      return;
    }

    // Floating parallax on the giant opening quotation mark
    gsap.fromTo(
      '.testimonial-mark',
      { opacity: 0, scale: 0.65, y: 24 },
      {
        opacity: 1,
        scale: 1,
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: quoteSectionRef.current,
          start: 'top 85%',
          end: 'center 42%',
          scrub: 0.7,
        },
      }
    );

    // Unique 3D blur-to-sharp perspective flip per word, scrubbed by scroll
    gsap.fromTo(
      '.testimonial-word',
      {
        opacity: 0.1,
        rotateX: -68,
        scale: 0.88,
        filter: 'blur(8px)',
        transformOrigin: '50% 80%',
      },
      {
        opacity: 1,
        rotateX: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.55,
        stagger: 0.09,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: quoteRef.current,
          start: 'top 82%',
          end: 'bottom 52%',
          scrub: 0.65,
        },
      }
    );

    // Attribution fade & scale-in + sequential star illumination
    const metaTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.testimonial-meta',
        start: 'top 90%',
        once: true,
      },
    });

    metaTl
      .fromTo(
        '.testimonial-meta',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
      .fromTo(
        '.testimonial-star',
        { opacity: 0.2, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.07,
          ease: 'back.out(2)',
        },
        '-=0.25'
      );

    // Journal heading word-by-word masked reveal
    gsap.fromTo(
      '.journal-word',
      { yPercent: 112, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: journalRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Journal kicker & CTA link
    gsap.fromTo(
      '.journal-reveal',
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: journalRef.current,
          start: 'top 78%',
          once: true,
        },
      }
    );

    // Journal cards curtain reveal + staggered copy rise
    gsap.fromTo(
      '.journal-card-media',
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.95,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journal-grid',
          start: 'top 82%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      '.journal-card-copy',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journal-grid',
          start: 'top 74%',
          once: true,
        },
      }
    );
  }, wrapperRef);

  return (
    <div ref={wrapperRef}>
      {/* Testimonial Quote Section */}
      <section
        ref={quoteSectionRef}
        aria-label="Listener testimonial"
        className="scroll-mt-[100px] overflow-hidden bg-[#f4f4f0] px-6 py-[clamp(90px,12vw,175px)] text-center text-[#1d1e19] max-[640px]:px-5 max-[640px]:py-20"
      >
        <p className="mb-7 flex items-center justify-center gap-2.5 font-mono text-[9px] font-medium uppercase leading-[1.5] tracking-[0.18em] text-[#77796f]">
          <span className="size-1.5 shrink-0 rounded-full bg-[#a5b36b]" aria-hidden="true" />
          LISTENERS, NOT JUST USERS
        </p>

        <div
          aria-hidden="true"
          className="testimonial-mark h-[72px] select-none font-serif text-[104px] leading-[0.9] text-[#c0c7a0] will-change-transform"
        >
          &ldquo;
        </div>

        <blockquote
          ref={quoteRef}
          className="mx-auto my-5 mb-11 max-w-[980px] text-[clamp(2.2rem,5vw,5.4rem)] font-semibold uppercase leading-[1.06] tracking-[-0.055em] [perspective:900px] max-[640px]:text-[clamp(1.95rem,8.8vw,3.5rem)]"
        >
          {QUOTE_WORDS.map(({ text, outline }, index) => (
            <span
              key={`${text}-${index}`}
              className={`testimonial-word mr-[0.22em] inline-block will-change-[transform,opacity,filter] ${
                outline ? 'text-transparent [-webkit-text-stroke:1px_#989a8e]' : ''
              }`}
            >
              {text}
            </span>
          ))}
        </blockquote>

        <div className="testimonial-meta flex items-center justify-center gap-3.5 text-left max-[480px]:flex-col max-[480px]:text-center">
          <span className="grid size-[42px] place-items-center rounded-full bg-[#d9ddc7] font-mono text-[10px] font-semibold tracking-[0.06em] text-[#24251f]">
            AM
          </span>
          <div className="grid gap-1">
            <strong className="text-[12px] font-semibold tracking-[-0.01em] text-[#171812]">
              Alex Morgan
            </strong>
            <span className="text-[11px] text-[#77796f]">Independent music producer</span>
          </div>
          <div
            className="ml-6 inline-flex items-center gap-0.5 text-[12px] text-[#8b9858] max-[480px]:ml-0 max-[480px]:mt-1"
            aria-label="5 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className="testimonial-star inline-block">
                &#9733;
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Section */}
      <section
        ref={journalRef}
        id="journal"
        aria-labelledby="journal-heading"
        className="scroll-mt-[100px] bg-[#e8e9e3] px-[max(32px,calc((100vw_-_1360px)/2))] py-[clamp(76px,9vw,140px)] text-[#20211c] max-[640px]:px-5 max-[640px]:py-[70px]"
      >
        <div className="mb-[clamp(36px,4.5vw,56px)] flex items-end justify-between gap-7 border-b border-[#d2d4cb] pb-8 max-[640px]:mb-8 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-4 max-[640px]:pb-6">
          <div>
            <p className="journal-reveal mb-5 flex items-center gap-2.5 font-mono text-[9px] font-medium uppercase leading-[1.5] tracking-[0.18em] text-[#77796f]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#a5b36b]" aria-hidden="true" />
              STORIES FROM OUR WORLD
            </p>
            <h2
              id="journal-heading"
              className="m-0 text-[clamp(2.7rem,5.4vw,5.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.065em] text-[#171812]"
            >
              {JOURNAL_HEADING_WORDS.map(({ text, outline }) => (
                <span
                  key={text}
                  className="mr-[0.16em] inline-block overflow-hidden pb-[0.06em] align-bottom"
                >
                  <span
                    className={`journal-word inline-block will-change-transform ${
                      outline
                        ? 'not-italic text-transparent [-webkit-text-stroke:1px_#74766b]'
                        : ''
                    }`}
                  >
                    {text}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <a
            href="#journal"
            className="journal-reveal mb-1 inline-flex shrink-0 items-center gap-4 border-b border-[#aeb09f] pb-[9px] text-[11px] font-semibold tracking-[0.03em] text-[#24251f] no-underline transition-[gap] duration-200 hover:gap-[23px] motion-reduce:transition-none"
          >
            Visit the journal <ArrowRight size={16} />
          </a>
        </div>

        <div className="journal-grid grid grid-cols-2 gap-[clamp(20px,2.4vw,32px)] max-[720px]:grid-cols-1 max-[720px]:gap-10">
          {JOURNAL_STORIES.map((story, index) => (
            <a
              key={story.title}
              href="#journal"
              className="group block text-[#20211c] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b9858]"
            >
              <div className="journal-card-media relative h-[clamp(260px,32vw,460px)] overflow-hidden bg-[#d4d5cd] will-change-[clip-path]">
                <img
                  src={story.image}
                  alt={story.title}
                  loading="lazy"
                  className="block size-full object-cover object-center saturate-[0.62] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05] group-hover:saturate-[0.88] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,20,16,0)_55%,rgba(18,20,16,0.42)_100%)]"
                />
                <span className="absolute right-4 bottom-4 flex items-center gap-2 font-mono text-[9px] font-medium tracking-[0.14em] text-[#f4f4f0]">
                  0{index + 1} <ArrowUpRight size={15} />
                </span>
              </div>

              <div className="journal-card-copy pt-5">
                <div className="mb-2.5 flex items-center justify-between gap-4 font-mono text-[9px] tracking-[0.14em] text-[#77796f] uppercase">
                  <span>{story.date}</span>
                  <span>{story.readTime}</span>
                </div>
                <h3 className="m-0 text-[clamp(1.55rem,2.6vw,2.55rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#171812] transition-colors duration-200 group-hover:text-[#4e572f]">
                  {story.title}
                </h3>
                <p className="mt-2.5 mb-0 max-w-[460px] text-[13px] leading-[1.7] text-[#5e6057]">
                  {story.excerpt}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
