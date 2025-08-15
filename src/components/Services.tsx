import { Printer, Layers, Cog } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Printer,
      title: '3D Printing',
      description: 'High-precision 3D printing services using state-of-the-art technology. From prototypes to production runs, we deliver exceptional quality.',
      features: ['FDM Printing', 'Multiple Materials', 'Post-Processing']
    },
    {
      icon: Layers,
      title: 'CAD Modeling',
      description: 'Professional CAD modeling and design services. We create detailed 3D models for any application.',
      features: ['Product Design', 'Technical Drawings', 'Design Optimization']
    },
    {
      icon: Cog,
      title: 'Prototyping',
      description: 'Rapid prototyping solutions to accelerate your product development. From concept validation to functional testing.',
      features: ['Rapid Turnaround', 'Iterative Design', 'Testing Support']
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-gradient-neon"
            data-aos="fade-up"
          >
            Our Services
          </h2>
          <p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Comprehensive 3D printing and design solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="card-glass group hover:scale-105 transition-all duration-500"
              data-aos="flip-left"
              data-aos-delay={index * 200}
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:neon-glow transition-all duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-2xl font-poppins font-semibold mb-4 text-foreground">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-primary font-medium">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;