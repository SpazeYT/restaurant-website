'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  isVegetarian?: boolean;
  isPopular?: boolean;
}

export interface MenuFilters {
  category: string;
  vegetarian?: boolean;
  search: string;
}

export default function MenuPage() {
  const [items, setItems] = React.useState<MenuItem[]>([
    { id: '1', name: 'Seared Scallops', description: 'Fresh Atlantic scallops with cauliflower purée, black truffle oil, and microgreens', price: '$38', category: 'starters', isVegetarian: false, isPopular: true },
    { id: '2', name: 'Wagyu Beef Tartare', description: 'Grade A5 Wagyu with quail egg yolk, capers, and toasted brioche', price: '$42', category: 'starters', isVegetarian: false, isPopular: true },
    { id: '3', name: 'Wild Mushroom Crostini', description: 'Foraged mushrooms on grilled sourdough with herb aioli and parmesan', price: '$18', category: 'starters', isVegetarian: true },
    { id: '4', name: 'Lobster Bisque', description: 'Creamy bisque with sherry, lobster meat, and truffle cream', price: '$16', category: 'starters', isVegetarian: false },
    { id: '5', name: 'Garden Salad', description: 'Mixed greens with seasonal vegetables, citrus vinaigrette, and toasted seeds', price: '$14', category: 'salads', isVegetarian: true },
    { id: '6', name: 'Ahi Tuna Poke', description: 'Ahi tuna with avocado, cucumber, edamame, and sesame soy dressing', price: '$26', category: 'salads', isVegetarian: false },
    { id: '7', name: 'Wagyu Ribeye', description: 'A5 Wagyu 12oz with truffle mashed potatoes and seasonal greens', price: '$88', category: 'mains', isVegetarian: false, isPopular: true },
    { id: '8', name: 'Braised Short Ribs', description: '12-hour braised short rib with red wine jus, parsnip purée and roasted carrots', price: '$68', category: 'mains', isVegetarian: false },
    { id: '9', name: 'Sea Bass', description: 'Pan-sea sea bass with cauliflower purée, miso glaze and baby potatoes', price: '$72', category: 'mains', isVegetarian: false },
    { id: '10', name: 'Dark Chocolate Fondant', description: 'Warm molten chocolate cake with vanilla bean ice cream and raspberry coulis', price: '$24', category: 'desserts', isVegetarian: true },
    { id: '11', name: 'Cheese Selection', description: 'Artisan cheese board with fig jam, grapes, and house-made crackers', price: '$32', category: 'desserts', isVegetarian: true },
    { id: '12', name: 'Saffron Panna Cotta', description: 'Saffron-infused panna cotta with caramelized orange and pistachio', price: '$22', category: 'desserts', isVegetarian: true },
  ]);

  const [filters, setFilters] = useState<MenuFilters>({
    category: 'all',
    vegetarian: undefined,
    search: '',
  });

  const filteredItems = items.filter((item) => {
    const categoryMatch = filters.category === 'all' || item.category === filters.category;
    const vegetarianMatch = filters.vegetarian === undefined || item.isVegetarian === filters.vegetarian;
    const searchMatch =
      item.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.description.toLowerCase().includes(filters.search.toLowerCase());
    return categoryMatch && vegetarianMatch && searchMatch;
  });

  const categories = [...new Set(items.map((item) => item.category))];

  return (
    <main className="min-h-screen bg-[var(--bg-elevated)] text-[var(--fg)] dark:bg-[#1e293b] dark:text-[#f8fafc] py-24 md:py-32 px-4 md:px-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-display text-[var(--fg)] mb-6">Our Menu</h2>
          <p className="text-[var(--muted)] text-lg max-w-2xl">
            A curated selection of seasonal dishes crafted with the finest ingredients.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-wrap gap-2 justify-center">
          {categories.map((category: string) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full border transition-colors ${
                filters.category === category
                  ? 'bg-[var(--accent)] text-white'
                  : 'border-[var(--muted)] text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--cream)]'
              }`}
              onClick={() => setFilters((prev) => ({ ...prev, category }))}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full max-w-2xl mx-auto mb-8">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search dishes..."
            className="w-full pl-10 pr-4 py-3 rounded-full border border-[var(--muted)] bg-[var(--card)] text-[var(--fg)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
            value={filters.search}
            onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
          />
        </div>

        {/* Menu items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial="hidden"
              animate="visible"
              transition={{ type: 'tween', duration: 0.5 }}
              className="group bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--muted)] hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 bg-gradient-to-t from-transparent via-[var(--gold)]/20 to-transparent">
                <span className="absolute top-2 left-2 px-2 py-1 text-xs rounded bg-[var(--accent)] text-white opacity-90">
                  {item.isPopular ? '★ Popular' : ''}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-medium text-[var(--fg)] mb-1">{item.name}</h3>
                <p className="text-sm text-[var(--muted)] line-clamp-2 mb-3">{item.description}</p>
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-bold text-[var(--accent)]">{item.price}</span>
                  <span className="text-[var(--muted)]/60 text-xs">{item.isVegetarian ? 'V' : ''}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
