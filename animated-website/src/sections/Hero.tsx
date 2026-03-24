import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import heroImg from '../assets/hero.png';
import AntigravityScene from '../components/AntigravityScene';
import FloatingGarment from '../components/FloatingGarment';

// Asset imports
import dress1 from '../assets/dress_1.png';
import jacket1 from '../assets/jacket_1.png';
import dress2 from '../assets/dress_2.png';

const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    
    // GSAP Cinematic Reveal
    const tl = gsap.timeline();
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: "expo.out",
      delay: 0.5
    })
    .from(".hero-subtitle", {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: "power2.out"
    }, "-=0.8")
    .from(".hero-cta", {
      opacity: 0,
      scale: 0.9,
      duration: 1,
      ease: "power2.out"
    }, "-=0.5");

    // Parallax effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;
      
      gsap.to(".hero-content", {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Antigravity 3D Background */}
      <AntigravityScene>
        <FloatingGarment 
          image={dress1} 
          position={[-4, 2, -2]} 
          scale={1.2} 
          name="Silk Aether" 
          price="$2,400" 
        />
        <FloatingGarment 
          image={jacket1} 
          position={[5, -1, -3]} 
          scale={1.5} 
          name="Obsidian Jacket" 
          price="$3,100" 
        />
        <FloatingGarment 
          image={dress2} 
          position={[-2, -3, -1]} 
          scale={1} 
          name="Drape Gown" 
          price="$2,850" 
        />
      </AntigravityScene>
      
      {/* Subtle Overlay Image */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 3 }}
        className="absolute inset-0 z-1 pointer-events-none"
      >
        <img src={heroImg} alt="" className="w-full h-full object-cover mix-blend-screen grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
      </motion.div>

      <div className="hero-content relative z-10 text-center px-4">
        <span className="hero-subtitle text-brand-gold tracking-[0.5em] text-xs uppercase block mb-6 px-4">
          Antigravity Collection
        </span>
        <h1 
          ref={titleRef}
          className="text-6xl md:text-[8rem] lg:text-[12rem] font-serif text-white uppercase leading-none tracking-tight mb-8 drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]"
        >
          Lumina
        </h1>
        <div className="hero-cta flex flex-col items-center">
          <button className="px-12 py-5 border border-brand-gold/30 text-white uppercase tracking-[0.3em] text-[10px] hover:bg-brand-gold hover:text-black transition-all duration-500 glass-panel">
            Defy Gravity
          </button>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
