import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const galleryImages = [
  'https://images.unsplash.com/photo-1581044777550-f4ca75e9bfaa?q=80&w=1587&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509631179647-0c500ba12c96?q=80&w=1287&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1470&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1473&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1480&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1485230895905-ef059344421b?q=80&w=1470&auto=format&fit=crop',
];

export const Gallery = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // Creates horizontal scroll effect tied to vertical scroll
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-brand-dark">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Floating Heading for Gallery */}
        <div className="absolute top-20 left-6 md:left-12 z-20 mix-blend-difference pointer-events-none">
          <h2 className="text-5xl md:text-8xl font-serif text-white uppercase tracking-widest font-light">
            Visual <br />
            <span className="text-brand-gold italic">Editorial</span>
          </h2>
          <p className="mt-4 text-xs tracking-[0.3em] text-white/70 uppercase">Spring / Summer 26</p>
        </div>

        <motion.div style={{ x }} className="flex gap-8 md:gap-16 px-6 md:px-32">
          {galleryImages.map((src, index) => {
            // Alternate aspect ratios slightly to create an editorial collage feel
            const isPortrait = index % 2 === 0;
            const aspectClass = isPortrait ? 'aspect-[3/4]' : 'aspect-square';
            const translateY = index % 2 !== 0 ? 'md:translate-y-24' : '';

            return (
              <motion.div
                key={index}
                className={`relative group overflow-hidden w-[70vw] sm:w-[50vw] md:w-[35vw] lg:w-[25vw] ${aspectClass} ${translateY} flex-shrink-0 cursor-pointer`}
              >
                <motion.div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${src})` }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                
                {/* Subtle detail overlay on hover */}
                <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/90 bg-black/40 px-3 py-1 backdrop-blur-sm">
                    Look {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            );
          })}
          
          {/* End cap */}
          <div className="w-[30vw] flex-shrink-0 flex items-center justify-center">
             <div className="text-center">
                <p className="text-brand-gold font-serif text-4xl mb-4 italic">Fin.</p>
                <div className="w-[1px] h-12 bg-white/30 mx-auto"></div>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative full-bleed noise layer if appropriate, currently just darkened bg */}
    </section>
  );
};
