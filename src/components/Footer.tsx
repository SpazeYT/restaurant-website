'use client';

import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg)] border-t border-white/10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-display text-[var(--fg)] mb-4">
              AURORA
            </h3>
            <p className="text-[var(--muted)] max-w-md">
              A premium restaurant experience where culinary artistry meets warm hospitality.
              Join us for an unforgettable dining journey.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-[var(--fg)] mb-4">Contact</h4>
            <ul className="space-y-2 text-[var(--muted)]">
              <li>
                <strong>Phone:</strong> +1 (555) 123-4567
              </li>
              <li>
                <strong>Email:</strong> info@aurorestaurant.com
              </li>
              <li>
                <strong>Address:</strong> 123 Gourmet Lane, Culinary City, CC 56789
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-[var(--fg)] mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.13 15.4a9 9 0 0 1-12.73 0" />
                  <path d="M4 21v-2a4 4 0 0 1 4-4h5.37" />
                </svg>
              </a>
              <a href="#" className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1 -7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
              <a href="#" className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-8 mt-12">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <p className="text-[var(--muted)] text-sm">
              © {currentYear} Aurora Restaurant. All rights reserved.
            </p>
            <div className="flex space-x-4 text-[var(--muted)] text-sm">
              <a href="#" className="hover:text-[var(--fg)] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[var(--fg)] transition-colors ml-4">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[var(--fg)] transition-colors ml-4">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
