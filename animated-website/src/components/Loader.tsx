import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "expo.inOut",
          onComplete
        });
      }
    });

    tl.from(textRef.current, {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: "power2.out"
    })
    .to(progressRef.current, {
      width: "100%",
      duration: 2,
      ease: "power1.inOut"
    }, "-=0.5")
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: "power2.in"
    });
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[100] bg-brand-dark flex flex-col items-center justify-center">
      <div ref={textRef} className="text-center">
        <h2 className="font-serif text-3xl tracking-[0.4em] text-white uppercase mb-8">Lumina</h2>
        <div className="w-64 h-[2px] bg-white/10 relative overflow-hidden mx-auto">
          <div ref={progressRef} className="absolute inset-0 bg-brand-gold w-0" />
        </div>
        <p className="text-[8px] uppercase tracking-[0.5em] text-white/30 mt-6 animate-pulse">Establishing Connection</p>
      </div>
    </div>
  );
};

export default Loader;
