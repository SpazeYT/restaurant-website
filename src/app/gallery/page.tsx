'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function GalleryPage() {
  const images = [
    { id: '1', alt: 'Seared Scallops', caption: 'Seared Scallops with cauliflower purée' },
    { id: '2', alt: 'Wagyu Beef Tartare', caption: 'Grade A5 Wagyu Beef Tartare' },
    { id: '3', alt: 'Lobster Risotto', caption: 'Sustainable Lobster Risotto' },
    { id: '4', alt: 'Duck Confit', caption: 'Slow-cooked Duck Confit' },
    { id: '5', alt: 'Dark Chocolate Fondant', caption: 'Dark Chocolate Fondant' },
    { id: '6', alt: 'Cheese Selection', caption: 'Artisan Cheese Board' },
    { id: '7', alt: 'Dining Room', caption: 'Elegant dining room interior' },
    { id: '8', alt: 'Bar Area', caption: 'Craft cocktail bar' },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-elevated)] text-[var(--fg)] dark:bg-[#1e293b] dark:text-[#f8fafc] py-24 md:py-32 px-4 md:px-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display text-[var(--fg)] text-center mb-16">
          Gallery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <motion.div
              key={img.id}
              initial="hidden"
              animate="visible"
              transition={{ type: 'tween', delay: Number(img.id) * 0.08, duration: 0.6 }}
              className="group rounded-2xl overflow-hidden bg-[var(--card)] border border-[var(--muted)] hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-[var(--gold)] opacity-10 to-[var(--accent)] opacity-5 relative">
                <div className="absolute inset-0 flex items-center justify-center text-[var(--muted)] text-sm">
                  {img.alt}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-[var(--fg)] mb-2">{img.caption}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
