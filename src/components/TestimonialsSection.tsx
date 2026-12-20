'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export default function TestimonialsSection() {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sophia R.',
      role: 'Food & Wine Enthusiast',
      rating: 5,
      content: "The most exceptional dining experience I've had this year. Every dish was a work of art, and the service was impeccable. We'll definitely be returning for special occasions.",
    },
    {
      id: '2',
      name: 'Liam C.',
      role: 'Corporate Executive',
      rating: 5,
      content: 'Perfect for business dinners and celebrations. The ambiance is sophisticated without being pretentious, and the menu offers something for every palate. The wine pairing recommendations were spot-on.',
    },
    {
      id: '3',
      name: 'Mia T.',
      role: 'Local Critic',
      rating: 4,
      content: 'A truly premium restaurant experience. The attention to detail in both the food and the presentation is remarkable. My only wish is that the reservation system were a bit more flexible.',
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display text-[var(--fg)] mb-6">
            Guest Testimonials
          </h2>
          <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto">
            Read what our guests have to say about their dining experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial="hidden"
              animate="visible"
              transition={{ type: 'tween', delay: Number(testimonial.id) * 0.1, duration: 0.6 }}
              className="bg-[var(--card)] rounded-2xl p-8 md:p-12 border border-[var(--muted)]"
            >
              <div className="flex gap-3 mb-4">
                {/* Rating stars */}
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-[var(--gold)] text-sm ${
                      star <= testimonial.rating ? 'fill' : 'outline'
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <p className="text-[var(--muted)] text-lg line-clamp-3 mb-6">
                {testimonial.content}
              </p>
              <div className="flex items-baseline justify-between">
                <span className="text-[var(--fg)] font-medium">{testimonial.name}</span>
                <span className="text-[var(--muted)] text-sm">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
