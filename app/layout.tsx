import type { Metadata } from 'next';
import './globals.css';
import { Geist } from "next/font/google";
import SmoothScroll from '@/components/SmoothScroll';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Resonex — Flagship Acoustic Engineering',
  description:
    'Resonex: Flagship planar magnetic headphones engineered with aerospace titanium, custom acoustics, and uncompromising fidelity.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Syne:wght@600;700;800&family=Unbounded:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f7f9f7] font-sans text-[#0d0f0e] antialiased selection:bg-[#b9dfc0] selection:text-[#0d0f0e]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
