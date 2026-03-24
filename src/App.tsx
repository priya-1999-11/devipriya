import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { Collections } from './sections/Collections';
import { ProductShowcase } from './sections/ProductShowcase';
import { Gallery } from './sections/Gallery';
import { BrandStory } from './sections/Story';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-gold-light selection:text-brand-dark">
      <Navbar />
      
      <main>
        <Hero />
        <Collections />
        <ProductShowcase />
        <Gallery />
        <BrandStory />
      </main>

      <Footer />
    </div>
  );
}

export default App;
