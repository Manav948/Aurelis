'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const links = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PRODUCTS', href: '#collections' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useGSAPContext(() => {
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      '.nav-shell',
      { opacity: 0, y: -24 },
      { opacity: 1, y: 0, duration: 0.72, clearProps: 'transform' }
    ).fromTo(
      '.nav-item-anim',
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, clearProps: 'transform' },
      '-=0.38'
    );
  }, headerRef);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 right-0 left-0 z-40 w-full transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ${
        isScrolled
          ? 'border-b border-[#0c0f0d]/[0.08] bg-[#f7f9f7]/85 shadow-[0_6px_28px_rgba(12,15,13,0.05)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="nav-shell mx-auto flex min-h-[82px] w-[min(1440px,calc(100%_-_64px))] items-center justify-between gap-6 max-[800px]:min-h-[70px] max-[800px]:w-[calc(100%_-_40px)] max-[430px]:w-[calc(100%_-_32px)]">
        <a
          className="nav-item-anim inline-flex w-fit items-center gap-3 text-[#0c0f0d] no-underline transition-opacity duration-200 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-4"
          href="#home"
          aria-label="Resonex home"
          onClick={closeMenu}
        >
          <span
            className="grid size-[30px] place-items-center rounded-[5px] border-[2.2px] border-[#0c0f0d] bg-white/40 max-[430px]:size-7"
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path
                d="M2 13.5C5.2 13.5 6.8 10.6 9 9C11.2 7.4 12.8 4.5 16 4.5"
                stroke="#0c0f0d"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="5.2" cy="5.8" r="1.4" fill="#0c0f0d" />
              <circle cx="12.8" cy="12.2" r="1.4" fill="#0c0f0d" />
            </svg>
          </span>
          <span className="font-['Unbounded','Syne',sans-serif] text-[15px] font-extrabold tracking-[0.12em] max-[430px]:text-[13px] max-[430px]:tracking-[0.08em]">
            RESONEX
          </span>
        </a>

        <nav
          id="resonex-navigation"
          className={`flex items-center gap-[clamp(22px,2.8vw,40px)] max-[800px]:absolute max-[800px]:top-full max-[800px]:right-0 max-[800px]:left-0 max-[800px]:items-stretch max-[800px]:gap-0 max-[800px]:border-b max-[800px]:border-[#0c0f0d]/[0.08] max-[800px]:bg-[#f7f9f7]/[0.97] max-[800px]:px-5 max-[800px]:py-2 max-[800px]:shadow-[0_14px_30px_rgba(12,15,13,0.08)] max-[800px]:backdrop-blur-md ${
            isMenuOpen ? 'max-[800px]:grid' : 'max-[800px]:hidden'
          }`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a
              className="nav-item-anim relative inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.07em] text-[#171b18] no-underline transition-colors duration-200 after:absolute after:right-0 after:bottom-[8px] after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0c0f0d] after:transition-transform after:duration-200 after:content-[''] hover:text-[#0c0f0d] hover:after:scale-x-100 focus-visible:text-[#0c0f0d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-4 focus-visible:after:scale-x-100 max-[800px]:min-h-[50px] max-[800px]:border-b max-[800px]:border-[#0c0f0d]/[0.07] max-[800px]:after:hidden max-[800px]:last:border-b-0 motion-reduce:transition-none motion-reduce:after:transition-none"
              href={link.href}
              key={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="nav-item-anim hidden size-[42px] items-center justify-center rounded-md border border-[#0c0f0d]/[0.16] bg-white/50 text-[#0c0f0d] backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1c3323] focus-visible:outline-offset-4 max-[800px]:inline-flex max-[430px]:size-[38px]"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="resonex-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
