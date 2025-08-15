import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Josh',
    
      rating: 5,
      text: 'Very quick on designing of parts. Quick to make changes if needed. Thanks again',
      
    },
    {
      id: 2,
      name: 'Judy',

      rating: 5,
      text: 'I asked for a very unique item. He did an great job . Greatly appreciated. Thak you',
     
    },
    {
      id: 3,
      name: 'Brandon',
      
      rating: 5,
      text: 'Very friendly, great design skills. Highly recommend.',
      
    },
    {
      id: 4,
      name: 'James',
      
      rating: 5,
      text: 'I have used him in the past several times. Always quick to respond and very talented with multiple projects',
      
    },
    {
      id: 5,
      name: 'Ibrahim',
      
      rating: 5,
      text: 'Was great. Part worked perfectly',
      
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-primary fill-current' : 'text-gray-400'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-gradient-neon"
            data-aos="fade-up"
          >
            Client Reviews
          </h2>
          <p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Hear what our clients say about our services and quality
          </p>
        </div>

        <div className="max-w-6xl mx-auto" data-aos="fade-up" data-aos-delay="400">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet',
              bulletActiveClass: 'swiper-pagination-bullet-active',
            }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="reviews-swiper"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <Card className="card-glass h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <Quote className="w-8 h-8 text-primary mr-3" />
                      <div className="flex">{renderStars(review.rating)}</div>
                    </div>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed italic">
                      "{review.text}"
                    </p>
                    
                    <div className="border-t border-border/20 pt-4">
                      <div className="font-poppins font-semibold text-foreground">
                        {review.name}
                      </div>
                      <div className="text-sm text-primary">{review.role}</div>
                      <div className="text-sm text-muted-foreground">
                        {review.company}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="swiper-button-prev !text-primary !text-2xl"></div>
          <div className="swiper-button-next !text-primary !text-2xl"></div>
        </div>
      </div>

      <style>{`
        .reviews-swiper .swiper-pagination-bullet {
          background-color: hsl(var(--muted));
          opacity: 0.5;
        }
        
        .reviews-swiper .swiper-pagination-bullet-active {
          background-color: hsl(var(--primary));
          opacity: 1;
        }
        
        .swiper-button-prev,
        .swiper-button-next {
          color: hsl(var(--primary)) !important;
        }
        
        .swiper-button-prev:hover,
        .swiper-button-next:hover {
          filter: drop-shadow(0 0 10px hsl(var(--primary) / 0.5));
        }
      `}</style>
    </section>
  );
};

export default Reviews;