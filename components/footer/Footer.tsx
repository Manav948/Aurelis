'use client';

import { useRef } from 'react';
import { useGSAPContext } from '@/hooks/useGSAPContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

const WORDMARK_LETTERS = 'Resonex'.split('');

const EXPLORE_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Collections', href: '#collections' },
    { label: 'Journal', href: '#journal' },
] as const;

const CONNECT_LINKS = [
    { label: 'LinkedIn', href: '#linkedin' },
    { label: 'X / Twitter', href: '#twitter' },
    { label: 'YouTube', href: '#youtube' },
] as const;

export function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const prefersReducedMotion = useReducedMotion();

    useGSAPContext(() => {
        if (prefersReducedMotion) {
            gsap.set('.footer-line, .footer-letter, .footer-mark, .footer-bottom-line', {
                opacity: 1,
                y: 0,
                yPercent: 0,
                scale: 1,
            });
            return;
        }

        // 1. Line-by-line entrance for top columns when reached
        gsap.fromTo(
            '.footer-line',
            { opacity: 0, y: 18 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.055,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: 'top 82%',
                    once: true,
                },
            }
        );

        // 2. Giant logo mark + letter-by-letter masked reveal for "Resonex"
        const brandTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.footer-brand-stage',
                start: 'top 90%',
                once: true,
            },
        });

        brandTl
            .fromTo(
                '.footer-mark',
                { opacity: 0, scale: 0.84, y: 40 },
                { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: 'power3.out' }
            )
            .fromTo(
                '.footer-letter',
                { yPercent: 112, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.065,
                    ease: 'power3.out',
                },
                '-=0.58'
            )
            .fromTo(
                '.footer-bottom-line',
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
                '-=0.35'
            );

        // 3. Continuous moving warm peach -> pink glow drifting along the bottom
        gsap.to('.footer-glow-peach', {
            xPercent: 26,
            yPercent: -14,
            scale: 1.12,
            duration: 6.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        gsap.to('.footer-glow-pink', {
            xPercent: -24,
            yPercent: 12,
            scale: 1.16,
            duration: 7.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        gsap.to('.footer-glow-coral', {
            xPercent: 18,
            scale: 1.18,
            duration: 8.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    }, footerRef);

    return (
        <footer
            ref={footerRef}
            id="contact"
            aria-label="Resonex footer"
            className="relative isolate scroll-mt-[100px] overflow-hidden bg-[#f7f7f4] text-[#221e1c]"
        >
            {/* Moving bottom ambient glow (peach -> warm coral -> rose pink) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%] overflow-hidden"
            >
                <div className="footer-glow-peach absolute -bottom-[42%] left-[4%] h-[320px] w-[46vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,176,120,0.82)_0%,rgba(255,198,150,0.45)_45%,rgba(255,255,255,0)_76%)] blur-[58px]" />
                <div className="footer-glow-pink absolute -bottom-[46%] right-[14%] h-[340px] w-[48vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,120,188,0.8)_0%,rgba(255,158,208,0.46)_48%,rgba(255,255,255,0)_78%)] blur-[64px]" />
                <div className="footer-glow-coral absolute -bottom-[36%] left-[32%] h-[280px] w-[38vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,148,142,0.58)_0%,rgba(255,180,170,0.28)_50%,rgba(255,255,255,0)_78%)] blur-[54px]" />
            </div>

            <div className="relative z-10 mx-auto flex min-h-[min(640px,82svh)] w-full max-w-[1440px] flex-col justify-between px-[clamp(24px,4vw,56px)] pt-[clamp(56px,6.5vw,84px)] pb-[clamp(22px,2.8vw,34px)]">
                {/* Top 3-column info grid */}
                <div className="grid max-w-[980px] grid-cols-3 gap-[clamp(32px,6vw,96px)] max-[720px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-9">
                    {/* Explore */}
                    <div className="flex flex-col items-start gap-1.5">
                        <p className="footer-line m-0 mb-2 font-mono text-[11px] font-medium tracking-[0.04em] text-[#8f8a85]">
                            Explore
                        </p>
                        {EXPLORE_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="footer-line text-[15px] font-medium leading-[1.6] text-[#231f1d] no-underline transition-opacity duration-200 hover:opacity-55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231f1d]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Connect */}
                    <div className="flex flex-col items-start gap-1.5">
                        <p className="footer-line m-0 mb-2 font-mono text-[11px] font-medium tracking-[0.04em] text-[#8f8a85]">
                            Connect
                        </p>
                        {CONNECT_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="footer-line text-[15px] font-medium leading-[1.6] text-[#231f1d] no-underline transition-opacity duration-200 hover:opacity-55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231f1d]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col items-start max-[720px]:col-span-2 max-[480px]:col-span-1">
                        <p className="footer-line m-0 mb-3.5 font-mono text-[11px] font-medium tracking-[0.04em] text-[#8f8a85]">
                            Contact
                        </p>
                        <a
                            href="mailto:hello@resonex.audio"
                            className="footer-line mb-6 text-[15px] font-medium leading-[1.5] text-[#231f1d] no-underline transition-opacity duration-200 hover:opacity-55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231f1d]"
                        >
                            Reach out
                        </a>

                        <address className="footer-line mb-5 not-italic text-[14px] font-medium leading-[1.5] text-[#2d2927]">
                            Affolternstrasse 42
                            <br />
                            8050 Zurich, Switzerland
                        </address>

                        <address className="footer-line not-italic text-[14px] font-medium leading-[1.5] text-[#2d2927]">
                            1004 Treat Avenue,
                            <br />
                            San Francisco, CA, 94110, United States
                        </address>
                    </div>
                </div>

                {/* Giant bottom wordmark + geometric mark */}
                <div className="footer-brand-stage mt-[clamp(64px,11vw,148px)]">
                    <div className="flex items-center justify-between gap-[clamp(14px,3.2vw,44px)] max-[560px]:gap-3">
                        {/* Geometric Resonex emblem echoing the sculptural mark */}
                        <div
                            className="footer-mark shrink-0 text-[#221e1c]"
                            aria-hidden="true"
                        >
                            <svg
                                className="h-[clamp(56px,13.5vw,196px)] w-[clamp(56px,13.5vw,196px)]"
                                viewBox="0 0 120 120"
                                fill="none"
                            >
                                <rect
                                    x="8"
                                    y="14"
                                    width="22"
                                    height="92"
                                    rx="11"
                                    fill="currentColor"
                                />
                                <path
                                    d="M38 18L108 54C112 56 112 64 108 66L38 102C34 104 30 100 30 96V24C30 20 34 16 38 18Z"
                                    stroke="currentColor"
                                    strokeWidth="20"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                                <circle cx="48" cy="60" r="9" fill="#f7f7f4" />
                            </svg>
                        </div>

                        {/* Oversized wordmark with letter-by-letter masked entrance */}
                        <h2
                            aria-label="Resonex"
                            className="m-0 flex flex-1 items-baseline justify-start overflow-hidden font-['Unbounded','Syne',system-ui,sans-serif] text-[clamp(3.1rem,12.2vw,12rem)] font-bold leading-[0.88] tracking-[-0.045em] text-[#221e1c]"
                        >
                            {WORDMARK_LETTERS.map((letter, index) => (
                                <span
                                    key={`${letter}-${index}`}
                                    className="inline-block overflow-hidden pb-[0.06em]"
                                >
                                    <span className="footer-letter inline-block will-change-transform">
                                        {letter}
                                    </span>
                                </span>
                            ))}
                        </h2>
                    </div>

                    {/* Bottom micro bar */}
                    <div className="mt-[clamp(24px,3.2vw,42px)] flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium text-[#3b3532]">
                        <div className="footer-bottom-line flex items-center gap-6">
                            <a
                                href="#privacy"
                                className="text-[#3b3532] no-underline transition-opacity duration-200 hover:opacity-55"
                            >
                                Privacy Policy
                            </a>
                            <a
                                href="#imprint"
                                className="text-[#3b3532] no-underline transition-opacity duration-200 hover:opacity-55"
                            >
                                Imprint
                            </a>
                        </div>
                        <span className="footer-bottom-line font-mono text-[10px] tracking-[0.04em] text-[#5e5652]">
                            &copy; 2026 Resonex Audio
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
