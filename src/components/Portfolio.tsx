import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import portfolio1 from '@/assets/AC_VENT.png';
import portfolio2 from '@/assets/Headlight.png';
import portfolio3 from '@/assets/BoxCutter.png';
import portfolio4 from '@/assets/Compass.png';
import newImage from '@/assets/Award.png';
import newImage1 from '@/assets/bikeexhaust.png';
//import newImage2 from '@/assets/hook.png';
import newImage3 from '@/assets/remotebatteryslot.png';
import newImage4 from '@/assets/screwdriver.png';
import newImage5 from '@/assets/bikelens.png';
import newImage6 from '@/assets/F1LogoBack .png';
import newImage7 from '@/assets/SewerMachine.png';
import newImage8 from '@/assets/cameraholder.png';

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const cadItems = [
    {
      id: 1,
      image: portfolio1,
      title: 'AC Vent for Car',
    },
    {
      id: 2,
      image: portfolio4,
      title: 'Compass',
    },
    {
      id: 3,
      image: portfolio2,
      title: 'Car Headlight Cover',
    },
    {
      id: 4,
      image: portfolio3,
      title: 'Box Cutter',
      
    },
    {
      id: 5,
      image: newImage,
      title: 'Award'
    },
    {
      id: 6,
      image: newImage1,
      title: 'Bike Exhaust Cap'
    },

    {
      id: 8,
      image: newImage3,
      title: 'Remote Battery Slot'
    },
    {
      id: 9,
      image: newImage4,
      title: 'Screwdriver'
    },
    {
      id: 10,
      image: newImage5,
      title: 'Bike Lens Cover'
    },
    {
      id: 11,
      image: newImage6,
      title: 'F1 Logo'
    },
    {
      id: 12,
      image: newImage7,
      title: 'Robotic Sewer Machine Camera Mount'
    },
    {
      id: 12,
      image: newImage8,
      title: 'Camera Holder'
    }
  ];

  
  
  const printedItems = [
    {
      id: 3,
      image: portfolio2,
      title: 'Precision Prototypes',
    },
    {
      id: 4,
      image: portfolio3,
      title: 'Industrial 3D Printing',
      
    }
  ];

  const openLightbox = (imageSrc: string) => {
    setSelectedImage(imageSrc);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <section id="portfolio" className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-gradient-neon"
              data-aos="fade-up"
            >
              Our Work
            </h2>
            <p 
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Showcasing our latest projects and technical capabilities
            </p>
          </div>

          {/* CAD Images Section */}

          <div className="mb-16">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {cadItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-lg cursor-pointer parallax-tilt"
                  data-aos="zoom-in"
                  data-aos-delay={index * 150}
                  onClick={() => openLightbox(item.image)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <ZoomIn className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="text-lg font-poppins font-semibold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Printed Parts Section */}
            {/*
          <div>
           {} <h3 
              className="text-2xl md:text-3xl font-poppins font-bold mb-8 text-center text-gradient-neon"
              data-aos="fade-up"
            >
              3D Printed Parts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {printedItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-lg cursor-pointer parallax-tilt"
                  data-aos="zoom-in"
                  data-aos-delay={index * 150 + 300}
                  onClick={() => openLightbox(item.image)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <ZoomIn className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="text-lg font-poppins font-semibold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          */}
        </div>
      </section>
     
      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 text-white hover:text-primary"
            onClick={closeLightbox}
          >
            <X size={32} />
          </Button>
          <img
            src={selectedImage}
            alt="Portfolio item"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={closeLightbox}
          />
        </div>
      )}
    </>
  );
};

export default Portfolio;