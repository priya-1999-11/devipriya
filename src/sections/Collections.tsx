import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const collections = [
  {
    id: 1,
    title: 'Nocturne',
    category: 'Evening Elegance',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1287&auto=format&fit=crop',
    color: 'emerald'
  },
  {
    id: 2,
    title: 'Velocity',
    category: 'Urban Avant-Garde',
    image: 'https://images.unsplash.com/photo-1550614000-4b95d4ebfaeb?q=80&w=1287&auto=format&fit=crop',
    color: 'brand-gold'
  },
  {
    id: 3,
    title: 'Aura',
    category: 'Minimalist Resort',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1320&auto=format&fit=crop',
    color: 'slate'
  }
];

export const Collections = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const headerY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="collections" ref={containerRef} className="py-24 relative bg-brand-dark overflow-hidden">
      <div className="w-full px-4 md:px-8 max-w-[1920px] mx-auto">
        <motion.div style={{ y: headerY }} className="mb-16 md:mb-24 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-white uppercase tracking-[0.2em] text-center font-light">
            Curated <span className="text-brand-gold italic">Collections</span>
          </h2>
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-brand-gold to-transparent mx-auto mt-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 md:gap-4 w-full">
          {collections.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative h-[70vh] min-h-[500px] overflow-hidden cursor-pointer"
            >
              {/* Background Image with intense zoom effect */}
              <motion.div 
                className="absolute inset-0 bg-cover bg-center origin-center transition-transform duration-[1.5s] ease-out group-hover:scale-[1.05]"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              
              {/* Refined overlays */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Content Box */}
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between z-10">
                <div className="overflow-hidden">
                  <motion.p 
                    className={`text-[10px] uppercase tracking-[0.3em] text-white/90 font-semibold transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out`}
                  >
                    {item.category}
                  </motion.p>
                </div>

                <div className="transform translate-y-12 group-hover:translate-y-0 transition-all duration-700 ease-out flex flex-col items-start">
                  <h3 className="text-4xl md:text-5xl font-serif text-white tracking-widest mb-6 font-light">
                    {item.title}
                  </h3>
                  <button className="opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 text-[10px] uppercase tracking-[0.3em] border-b border-brand-gold pb-2 text-white hover:text-brand-gold-light hover:border-brand-gold-light">
                    Discover Collection
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
