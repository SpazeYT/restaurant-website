'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Menu', to: '/menu' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg)]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-display text-[var(--fg)] tracking-widest">
          AURORA
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-8">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                href={link.to}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.to ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/reservations"
              className="inline-block px-4 py-2 bg-[var(--accent)] text-white text-sm font-medium rounded-full hover:bg-[var(--gold)] transition-colors"
            >
              Reserve
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-[var(--fg)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <ul className="md:hidden bg-[var(--bg)] border-t border-white/10 px-4 py-4 space-y-3">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                href={link.to}
                className={`block py-2 text-base ${
                  pathname === link.to ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/reservations" className="block py-2 px-4 bg-[var(--accent)] text-white text-base rounded-full">
              Reserve a Table
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
