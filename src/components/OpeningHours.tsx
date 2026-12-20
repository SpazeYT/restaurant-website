'use client';

import React from 'react';

export default function OpeningHours() {
  return (
    <section className="py-24 md:py-32 bg-[var(--bg-elevated)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display text-[var(--fg)] mb-6">
              Opening Hours
            </h2>
            <p className="text-[var(--muted)] text-lg mb-8">
              We believe great dining starts with great timing. Join us seven days a week for an unforgettable culinary experience.
            </p>
            <dl className="space-y-4">
              <div className="flex items-baseline gap-4">
                <dt className="font-medium text-[var(--accent)]">Monday - Thursday</dt>
                <dd className="text-[var(--fg)]">Closed</dd>
              </div>
              <div className="flex items-baseline gap-4">
                <dt className="font-medium text-[var(--accent)]">Friday - Saturday</dt>
                <dd className="text-[var(--fg)]">5:00 PM - 11:00 PM</dd>
              </div>
              <div className="flex items-baseline gap-4">
                <dt className="font-medium text-[var(--accent)]">Sunday</dt>
                <dd className="text-[var(--fg)]">3:00 PM - 10:00 PM</dd>
              </div>
            </dl>
          </div>
          <div className="relative flex lg:justify-end">
            {/* Decorative clock icon */}
            <div className="absolute -top-4 -right-4 text-[var(--gold)] text-4xl">♈</div>
            <div className="w-80 h-80 bg-gradient-to-br from-[var(--gold)] to-[var(--accent)] rounded-full opacity-5 rotate-6 transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
