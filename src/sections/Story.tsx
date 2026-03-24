import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const BrandStory = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y1 = useTransform(smoothProgress, [0, 1], [0, 300]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, -300]);
  const opacity = useTransform(smoothProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section id="story" ref={sectionRef} className="relative py-40 bg-brand-darker overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-[800px] border-l border-b border-brand-gold/10" />
      <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-gradient-to-r from-transparent via-brand-gold/5 to-transparent" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Image Parallax */}
        <div className="w-full md:w-1/2 flex justify-center h-[700px] relative">
          <motion.div 
            style={{ y: y1 }}
            className="w-full h-4/5 max-w-sm"
          >
            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1320&auto=format&fit=crop')] bg-cover bg-center" />
          </motion.div>
          <motion.div 
            style={{ y: y2 }}
            className="absolute bottom-0 right-10 w-1/2 h-1/2 hidden md:block"
          >
            <div className="w-full h-full border border-brand-gold/20 p-2 glass-panel">
               <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center" />
            </div>
          </motion.div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-brand-gold-light uppercase tracking-[0.4em] text-xs font-semibold mb-6"
          >
            Maison Lumina
          </motion.p>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-white mb-10 tracking-[0.1em] font-light leading-snug"
          >
            Artistry in <br />
            <span className="italic text-brand-gold">Motion</span>
          </motion.h2>

          <motion.div style={{ opacity }}>
             <p className="text-white/60 font-light text-lg mb-8 leading-relaxed">
              Founded on the principles of radical grace and uncompromising quality, Lumina is more than fashion. It is an exploration of form, where technology meets traditional craftsmanship.
            </p>
            <p className="text-white/60 font-light text-lg mb-10 leading-relaxed">
              Every garment is a carefully engineered piece of architecture designed not just to be worn, but to be experienced.
            </p>
            
            <a href="#" className="inline-flex items-center space-x-4 group">
              <span className="text-sm uppercase tracking-widest text-white group-hover:text-brand-gold transition-colors">
                Read the Manifesto
              </span>
              <div className="w-12 h-[1px] bg-white group-hover:w-20 group-hover:bg-brand-gold transition-all duration-300" />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
