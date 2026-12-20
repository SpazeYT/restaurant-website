'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export interface HeroProps {
  tagline: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

export default function Hero({ tagline, title, subtitle, ctaText, ctaLink }: HeroProps) {
  const router = useRouter();

  const handleCtaClick = () => {
    router.push(ctaLink);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[var(--bg)] via-[var(--bg-elevated)] to-[var(--card)] overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 opacity-20 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_50%_-20%,#e9456020,#f5a62315)]" />

      {/* Floating decorative shapes */}
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-[var(--gold)] rounded-full opacity-20 blur-2xl -translate-x-1/2 -translate-y-1/2 animate-float" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[var(--gold)] rounded-full opacity-20 blur-2xl animate-float" aria-hidden="true" />

      <div className="relative max-w-5xl mx-auto py-12 px-4 flex flex-col items-center text-center">
        {/* Tagline badge */}
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="px-3 py-1 bg-[var(--accent)] text-white text-sm font-medium rounded-full">
            {tagline}
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-[var(--fg)] leading-tight tracking-tight mb-6">
          {title}
        </h1>

        <p className="text-2xl md:text-3xl text-[var(--muted)] mb-12 max-w-xl">
          {subtitle}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-md">
          <button
            onClick={handleCtaClick}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-medium rounded-lg hover:bg-[var(--gold)] transition-colors"
          >
            {ctaText}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button
            onClick={() => router.push('/menu')}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[var(--accent)] text-[var(--accent)] font-medium rounded-lg hover:bg-[var(--accent)] hover:text-white transition-colors"
          >
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
}
