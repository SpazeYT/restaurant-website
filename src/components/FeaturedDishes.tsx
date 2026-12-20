'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface DishItem {
  name: string;
  description: string;
  price: string;
  category: string;
  isFeatured?: boolean;
}

export interface FeaturedDishesProps {
  dishes: DishItem[];
}

export default function FeaturedDishes() {
  const dishes: DishItem[] = [
    {
      name: 'Seared Scallops',
      description: 'Fresh Atlantic scallops with cauliflower purée, black truffle oil, and microgreens',
      price: '$38',
      category: 'starters',
      isFeatured: true,
    },
    {
      name: 'Wagyu Beef Tartare',
      description: 'Grade A5 Wagyu with quail egg yolk, capers, and toasted brioche',
      price: '$42',
      category: 'starters',
    },
    {
      name: 'Lobster Risotto',
      description: 'Sustainable lobster with arborio rice, saffron, and parmesan shavings',
      price: '$52',
      category: 'mains',
    },
    {
      name: 'Duck Confit',
      description: 'Slow-cooked duck leg with orange blossom honey, fingerling potatoes, and cherry gastrique',
      price: '$58',
      category: 'mains',
    },
    {
      name: 'Dark Chocolate Fondant',
      description: 'Warm molten chocolate cake with vanilla bean ice cream and raspberry coulis',
      price: '$24',
      category: 'desserts',
    },
    {
      name: 'Cheese Selection',
      description: 'Artisan cheese board with fig jam, grapes, and house-made crackers',
      price: '$32',
      category: 'desserts',
    },
  ];

  return (
    <section className="py-24 md:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display text-[var(--fg)] text-center mb-12">
          Signature Dishes
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial="hidden"
              animate="visible"
              transition={{ delay: index * 0.1, type: 'tween', duration: 0.6 }}
              className="group bg-[var(--card)] border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
              style={{ borderColor: 'var(--muted)' }}
            >
              <div className="relative h-64 bg-gradient-to-b from-[var(--gold)] opacity-20 to-transparent">
                {/* Food image placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl text-[var(--muted)]">Food Image</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-medium text-[var(--fg)] mb-2">{dish.name}</h3>
                <p className="text-[var(--muted)] text-sm line-clamp-2 mb-4">
                  {dish.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-[var(--accent)]">{dish.price}</span>
                  <span className="text-[var(--muted)]/70 text-sm">/ person</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
