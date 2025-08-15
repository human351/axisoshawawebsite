import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroVideo from '@/assets/bg-hero.mp4'; // <-- rename for clarity

const Hero = () => {
  useEffect(() => {
    // Initialize AOS animations when component mounts
    import('aos').then((AOS) => {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
      });
    });
  }, []);

  const handleDiscoverClick = () => {
    const servicesSection = document.querySelector('#services');
    servicesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0">
        <video
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full min-h-full min-w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          style={{ fontFamily: '"Goldman", cursive !important' }}
          className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 text-gradient-neon break-words"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          AXIS.OSHAWA
        </h1>
        <p
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          Professional CAD modelling & 3D printing services in Oshawa, Canada.
          From concept to creation, we bring your innovations to life.
        </p>

        <Button
          onClick={handleDiscoverClick}
          className="btn-hero text-lg"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          Discover More
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        data-aos="fade-up"
        data-aos-delay="1000"
      >
        <ChevronDown className="text-neon-green w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;