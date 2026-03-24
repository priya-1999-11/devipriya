import React, { useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Products from './sections/Products';
import Gallery from './sections/Gallery';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';

function App() {
  useSmoothScroll();
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-brand-dark text-white font-sans selection:bg-brand-gold selection:text-black">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Cinematic Quote Section */}
        <section className="py-60 bg-brand-darker border-y border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif text-white whitespace-nowrap leading-none grayscale opacity-20 italic">
               Lumina Maison
             </div>
          </div>
          
          <div className="container mx-auto px-6 text-center relative z-10">
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="text-3xl md:text-5xl font-serif max-w-5xl mx-auto leading-relaxed italic text-white/80"
              >
                "True luxury is found in the unspoken dialogue between <span className="text-brand-gold not-italic">form</span> and <span className="text-brand-gold not-italic">motion</span>."
              </motion.p>
              <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: "200px" }}
                 transition={{ duration: 2, delay: 0.5 }}
                 className="h-[1px] bg-brand-gold mx-auto mt-16"
              />
          </div>
        </section>

        <Products />
        <Gallery />
      </main>

      <footer className="py-32 bg-black border-t border-white/5 text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_70%)]" />
        <div className="relative z-10">
          <h2 className="font-serif text-4xl tracking-[0.5em] mb-12 text-white uppercase">Lumina</h2>
          <div className="flex justify-center space-x-12 mb-16 text-[10px] uppercase tracking-[0.3em] text-white/40">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Contact</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Instagram</a>
          </div>
          <p className="text-white/20 text-[8px] uppercase tracking-[0.4em]">© 2026 Maison Lumina. Crafted for the Future.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
