import React from 'react';
import { ShoppingBag, Menu } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass-panel' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex-1 hidden md:flex space-x-12">
          {['Collections', 'Maison', 'Editorial'].map(item => (
            <a key={item} href="#" className="relative group overflow-hidden">
               <span className="text-[10px] uppercase tracking-[0.4em] text-white/60 group-hover:text-brand-gold transition-colors block">
                 {item}
               </span>
               <div className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </a>
          ))}
        </div>
        <a href="#" className="font-serif text-3xl tracking-[0.3em] font-light text-white uppercase text-glow">Lumina</a>
        <div className="flex-1 flex justify-end items-center space-x-8">
          <button className="text-white hover:text-brand-gold transition-colors relative group">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-gold rounded-full" />
          </button>
          <button className="md:hidden text-white"><Menu size={20} /></button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
