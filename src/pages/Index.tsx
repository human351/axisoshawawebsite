import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';

const Index = () => {
  useEffect(() => {
    // Initialize AOS (Animate On Scroll)
    import('aos').then((AOS) => {
      import('aos/dist/aos.css');
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic',
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Reviews />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-black/95 border-t border-border/20 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-poppins font-bold text-gradient-neon mb-4">
            Axis.Oshawa
          </div>
          <p className="text-muted-foreground mb-4">
            Professional 3D printing and CAD modeling services in Oshawa, Canada
          </p>
          <div className="text-sm text-muted-foreground">
            © 2024 Axis.Oshawa. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;