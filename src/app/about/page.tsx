'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)] dark:bg-[#0f172a] dark:text-[#f8fafc] py-24 md:py-32 px-4 md:px-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-[var(--fg)] mb-6">
              Our Story
            </h2>
            <p className="text-[var(--muted)] text-lg mb-8 leading-relaxed">
              Founded in 2024, our restaurant emerged from a simple passion: bringing
              people together over beautifully crafted food. Every dish tells a story of
              seasonal ingredients, time-honored techniques, and the hands that prepared
              them with care.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--accent)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4l2 5h4l2-5h6l-2 5h2l-2-5h4l2 5h6l-2-5h2l2 5h4l-2-5h-6z" />
                </svg>
                <div>
                  <h4 className="font-medium text-[var(--fg)]">Chef's Philosophy</h4>
                  <p className="text-[var(--muted)] text-sm">We believe great dining starts with sourcing the finest seasonal ingredients from local artisans and farms.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--accent)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4l2 5h4l2-5h6l-2 5h2l-2-5h4l2 5h6l-2-5h2l2 5h4l-2-5h-6z" />
                </svg>
                <div>
                  <h4 className="font-medium text-[var(--fg)]">Sustainability</h4>
                  <p className="text-[var(--muted)] text-sm">We minimize waste, compost organic matter, and work only with suppliers who share our values.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--accent)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4l2 5h4l2-5h6l-2 5h2l-2-5h4l2 5h6l-2-5h2l2 5h4l-2-5h-6z" />
                </svg>
                <div>
                  <h4 className="font-medium text-[var(--fg)]">Hospitality</h4>
                  <p className="text-[var(--muted)] text-sm">Every guest is welcomed like family, with genuine warmth and attention to detail.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="relative">
            {/* Decorative image placeholder */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-[var(--card)]">
              <div className="absolute inset-0 flex items-center justify-center text-[var(--muted)]">
                <span>Restaurant Interior</span>
              </div>
            </div>
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ type: 'tween', duration: 0.8 }}
              className="absolute bottom-4 right-4 bg-[var(--gold)]/20 rounded-full p-8"
            />
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
