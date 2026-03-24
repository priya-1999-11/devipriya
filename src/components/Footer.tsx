export const Footer = () => {
  return (
    <footer className="bg-brand-darker border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif text-3xl font-light text-white uppercase tracking-[0.3em] mb-6">
               Lumina
            </h2>
            <p className="text-white/50 font-light text-sm max-w-sm leading-relaxed mb-8">
               A new paradigm in luxury fashion. Designed for the modern aesthete, combining cutting-edge material science with timeless silhouettes.
            </p>
            <div className="flex space-x-6">
              {['Instagram', 'Twitter', 'Pinterest'].map((social) => (
                <a 
                  key={social} 
                  href={`#${social.toLowerCase()}`} 
                  className="text-xs uppercase tracking-widest text-white/50 hover:text-brand-gold transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-brand-gold-light text-sm uppercase tracking-widest mb-6">Explore</h3>
            <ul className="space-y-4">
              {['Collections', 'New Arrivals', 'The Brand', 'Stores', 'Journal'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-brand-gold-light text-sm uppercase tracking-widest mb-6">Support</h3>
             <ul className="space-y-4">
              {['Contact Us', 'Shipping & Returns', 'FAQ', 'Care Guide', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Newsletter & Copyright */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="w-full md:w-auto">
             <p className="text-white/80 text-sm uppercase tracking-widest mb-4">Subscribe to our newsletter</p>
             <div className="flex w-full max-w-md">
               <input 
                 type="email" 
                 placeholder="Email Address" 
                 className="bg-transparent border-b border-white/30 px-0 py-2 text-white placeholder-white/30 focus:outline-none focus:border-brand-gold w-full transition-colors"
               />
               <button className="border-b border-brand-gold text-brand-gold ml-4 uppercase tracking-widest text-sm hover:text-white hover:border-white transition-colors">
                 Join
               </button>
             </div>
           </div>
           
           <p className="text-white/40 text-xs font-light">
             &copy; {new Date().getFullYear()} Lumina. All rights reserved.
           </p>
        </div>
      </div>
    </footer>
  );
};
