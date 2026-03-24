import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AntigravityScene from '../components/AntigravityScene';
import FloatingGarment from '../components/FloatingGarment';

// Assets
import dress1 from '../assets/dress_1.png';
import dress2 from '../assets/dress_2.png';
import dress3 from '../assets/dress_3.png';
import jacket1 from '../assets/jacket_1.png';
import jacket2 from '../assets/jacket_2.png';
import acc1 from '../assets/accessory_1.png';

const products = [
  { id: 1, name: 'Aether Silk Dress', category: 'Dresses', price: '$2,400', image: dress1 },
  { id: 2, name: 'Obsidian Structure', category: 'Jackets', price: '$3,100', image: jacket1 },
  { id: 3, name: 'Drape Gown', category: 'Dresses', price: '$2,850', image: dress2 },
  { id: 4, name: 'Utility Vest', category: 'Jackets', price: '$1,950', image: jacket2 },
  { id: 5, name: 'Sculpted Clutch', category: 'Accessories', price: '$850', image: acc1 },
  { id: 6, name: 'Midnight Robe', category: 'Dresses', price: '$3,200', image: dress3 },
];

const categories = ['All', 'Dresses', 'Jackets', 'Accessories'];

// Define zones in 3D space for each category
const ZONES: Record<string, [number, number, number]> = {
  'Dresses': [-5, 0, -2],
  'Jackets': [5, 2, -3],
  'Accessories': [0, -4, -1],
};

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const garmentPositions = useMemo(() => {
    return products.map((p, i) => {
      // If "All", disperse them in a wide area
      // If specific category, attract them to their zone with some random spread
      let basePos: [number, number, number] = [
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5
      ];

      if (activeCategory !== 'All' && activeCategory === p.category) {
        const zone = ZONES[p.category];
        basePos = [
          zone[0] + (Math.random() - 0.5) * 4,
          zone[1] + (Math.random() - 0.5) * 4,
          zone[2] + (Math.random() - 0.5) * 2
        ];
      } else if (activeCategory !== 'All' && activeCategory !== p.category) {
        // Push others far away or fade them out
        basePos = [
          basePos[0] * 5,
          basePos[1] * 5,
          basePos[2] - 20
        ];
      }

      return { ...p, targetPos: basePos };
    });
  }, [activeCategory]);

  return (
    <section className="relative h-screen bg-[#050505] overflow-hidden" id="collections">
      {/* 3D Antigravity Collection Area */}
      <AntigravityScene>
        {garmentPositions.map((p) => (
          <FloatingGarment
            key={p.id}
            image={p.image}
            position={p.targetPos}
            name={p.name}
            price={p.price}
            scale={1.2}
          />
        ))}
      </AntigravityScene>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="container mx-auto px-6 h-full flex flex-col justify-between py-24">
          <div className="flex flex-col items-center text-center">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-gold tracking-[0.4em] text-[10px] uppercase mb-4"
            >
              Zero Gravity
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-4xl md:text-7xl font-serif text-white uppercase tracking-wider mb-12 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              The <span className="italic text-brand-gold">Collection</span>
            </motion.h2>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 border-b border-white/5 pb-8 overflow-x-auto max-w-full pointer-events-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative py-2 text-[10px] uppercase tracking-[0.3em] transition-all duration-500 hover:text-white ${
                    activeCategory === cat ? 'text-brand-gold' : 'text-white/40'
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div 
                      layoutId="underline-antigravity" 
                      className="absolute -bottom-[1px] left-0 w-full h-[2px] bg-brand-gold shadow-[0_0_10px_#D4AF37]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center pointer-events-auto">
            <button className="group flex items-center space-x-6 text-white hover:text-brand-gold transition-all duration-500">
              <span className="text-[10px] uppercase tracking-[0.4em] opacity-40 group-hover:opacity-100">Explore Archive</span>
              <div className="w-16 h-[1px] bg-white/20 group-hover:bg-brand-gold group-hover:w-24 transition-all duration-500" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
