import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroImg from '../assets/hero.png';

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = gsap.fromTo(
      sectionRef.current,
      {
        translateX: 0,
      },
      {
        translateX: "-300vw",
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "2000 top",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      }
    );
    return () => {
      pin.kill();
    };
  }, []);

  const items = [
    { title: "Aether Concept I", category: "Vision", img: heroImg },
    { title: "Obsidian Drape", category: "Tailoring", img: heroImg },
    { title: "Kinetic Form", category: "Motion", img: heroImg },
    { title: "Digital Heritage", category: "Legacy", img: heroImg },
  ];

  return (
    <section className="overflow-hidden bg-brand-darker">
      <div ref={triggerRef}>
        <div ref={sectionRef} className="h-screen w-[400vw] flex flex-row relative">
          <div className="h-screen w-screen flex flex-col justify-center px-12 md:px-24">
             <h2 className="text-5xl md:text-[7rem] font-serif text-white uppercase tracking-wider mb-12">
               Visual <br /> <span className="italic text-brand-gold ml-24">Manifesto</span>
             </h2>
             <p className="text-white/30 tracking-[0.4em] uppercase text-[10px]">Scroll to Explore</p>
          </div>
          
          {items.map((item, i) => (
            <div key={i} className="h-screen w-screen flex items-center justify-center p-12 md:p-32">
              <div className="relative w-full h-full max-w-5xl group overflow-hidden border border-white/5">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000" 
                  alt={item.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-12 left-12 md:bottom-20 md:left-20">
                  <span className="text-brand-gold text-xs uppercase tracking-[0.5em] block mb-4">{item.category}</span>
                  <h3 className="text-4xl md:text-6xl font-serif text-white italic">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
