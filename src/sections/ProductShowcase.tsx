import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['New Collection', 'Trending', 'Streetwear', 'Luxury Essentials'];

const products = {
  'New Collection': [
    { id: 1, name: 'Obsidian Trench', price: '$1,200', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6cae4?q=80&w=1336&auto=format&fit=crop' },
    { id: 2, name: 'Aether Silhouette', price: '$850', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1470&auto=format&fit=crop' },
    { id: 3, name: 'Luna Silk Dress', price: '$1,800', image: 'https://images.unsplash.com/photo-1515347619147-3a18e2694b8a?q=80&w=1342&auto=format&fit=crop' },
    { id: 4, name: 'Vanguard Jacket', price: '$1,400', image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1395&auto=format&fit=crop' },
  ],
  'Trending': [
    { id: 5, name: 'Onyx Tailored Suit', price: '$2,100', image: 'https://images.unsplash.com/photo-1593030761757-71fae45aa0e5?q=80&w=1480&auto=format&fit=crop' },
    { id: 6, name: 'Cashmere Overcoat', price: '$3,200', image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1287&auto=format&fit=crop' },
    { id: 7, name: 'Monolith Boots', price: '$950', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5e15f?q=80&w=1287&auto=format&fit=crop' },
    { id: 8, name: 'Silk Ribbon Blouse', price: '$650', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6aa8ce?q=80&w=1470&auto=format&fit=crop' },
  ],
  'Streetwear': [
    { id: 9, name: 'Urban Cargo Pants', price: '$450', image: 'https://images.unsplash.com/photo-1523398002811-999aa8bb58d1?q=80&w=1470&auto=format&fit=crop' },
    { id: 10, name: 'Techwear Hoodie', price: '$380', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1287&auto=format&fit=crop' },
    { id: 11, name: 'Reflective Windbreaker', price: '$520', image: 'https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=1287&auto=format&fit=crop' },
    { id: 12, name: 'Platform Sneakers', price: '$680', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1450&auto=format&fit=crop' },
  ],
  'Luxury Essentials': [
    { id: 13, name: 'Signature Leather Belt', price: '$350', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1470&auto=format&fit=crop' },
    { id: 14, name: 'Minimalist Tote', price: '$1,250', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1287&auto=format&fit=crop' },
    { id: 15, name: 'Cashmere Scarf', price: '$420', image: 'https://images.unsplash.com/photo-1520903073614-d1dca370c634?q=80&w=1288&auto=format&fit=crop' },
    { id: 16, name: 'Timeless Sunglasses', price: '$480', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1460&auto=format&fit=crop' },
  ],
};

// 3D Tilt Card Component
const ProductCard = ({ product }: { product: any }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col cursor-pointer"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{
          rotateX: isHovered ? 5 : 0,
          rotateY: isHovered ? -5 : 0,
          z: isHovered ? 20 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative w-full aspect-[3/4] overflow-hidden mb-6"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        
        {/* Quick Add Button */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button className="w-full py-4 bg-white/90 backdrop-blur-sm text-black uppercase tracking-widest text-xs font-semibold hover:bg-brand-gold hover:text-white transition-colors">
            Quick Add
          </button>
        </div>
      </motion.div>

      <div className="flex flex-col items-center text-center">
        <h3 className="text-xl font-serif text-white tracking-widest mb-2 font-light">{product.name}</h3>
        <p className="text-brand-gold-light tracking-widest text-sm">{product.price}</p>
      </div>
    </motion.div>
  );
};

export const ProductShowcase = () => {
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <section id="showcase" className="py-32 bg-brand-dark min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-white uppercase tracking-[0.1em] font-light mb-8"
          >
            The <span className="text-brand-gold italic">Showcase</span>
          </motion.h2>

          {/* Categories Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 pb-4 border-b border-white/10 w-full max-w-4xl">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`relative pb-4 text-xs md:text-sm uppercase tracking-widest transition-colors duration-300 ${
                  activeTab === category ? 'text-brand-gold' : 'text-white/50 hover:text-white'
                }`}
              >
                {category}
                {activeTab === category && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-brand-gold"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="min-h-[800px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
            >
              {(products as any)[activeTab].map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center mt-20">
          <button className="px-10 py-5 border border-white/20 text-white uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};
