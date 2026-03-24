import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Cinematic Image */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')` }}
        />
        {/* Dark elegant overlay for contrast */}
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-brand-dark via-transparent to-black/30 mix-blend-multiply" />
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="text-brand-gold tracking-[0.4em] text-xs md:text-sm uppercase font-semibold">
            Spring / Summer 2026
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-serif text-white mb-6 uppercase tracking-wider leading-none"
        >
          Lumina
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl font-light mb-12 tracking-wide"
        >
          Redefining modern elegance. Experience a collection born from the synthesis of radical innovation and timeless artistry.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <a
            href="#collections"
            className="px-10 py-4 bg-white text-black font-semibold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-white transition-all duration-300"
          >
            Explore Collection
          </a>
          <a
            href="#story"
            className="px-10 py-4 border border-white/30 text-white uppercase tracking-widest text-xs hover:border-brand-gold hover:text-brand-gold-light transition-all duration-300 glass-panel"
          >
            Our Story
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 mb-4 writing-vertical-rl">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>
    </section>
  );
};
