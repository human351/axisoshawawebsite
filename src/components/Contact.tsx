import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { User, Mail, MessageSquare, Send, MapPin, Phone, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const response = await fetch('https://formspree.io/f/mldloypy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      toast({
        title: "Message Sent!",
        description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', message: '' });
    } else {
      toast({
        title: "Error",
        description: "There was a problem sending your message. Please try again.",
      });
    }
  } catch (error) {
    toast({
      title: "Error",
      description: "There was a problem sending your message. Please try again.",
    });
  }
  setIsLoading(false);
};

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      details: 'Oshawa, Ontario, Canada'
    },
    {
      icon: Phone,
      title: 'Email',
      details: 'axiis.xyz@gmail.com'
    },
    //{
    //  icon: Clock,
    //  title: 'Hours',
    //  details: 'Mon-Fri: 8AM-6PM'
    //}
  ];

  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-poppins font-bold mb-6 text-gradient-neon"
            data-aos="fade-up"
          >
            Get In Touch
          </h2>
          <p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Ready to bring your ideas to life? Let's discuss your next project.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card 
            className="card-glass"
            data-aos="fade-right"
            data-aos-delay="400"
          >
            <CardContent className="p-8">
              <h3 className="text-2xl font-poppins font-semibold mb-6 text-foreground">
                Send Us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="pl-12 h-12 bg-input/50 border-border/50 focus:border-primary transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="pl-12 h-12 bg-input/50 border-border/50 focus:border-primary transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <Textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="pl-12 pt-3 min-h-32 bg-input/50 border-border/50 focus:border-primary transition-colors resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full btn-neon h-12 text-lg font-semibold"
                >
                  {isLoading ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div 
            className="space-y-8"
            data-aos="fade-left"
            data-aos-delay="600"
          >
            <div>
              <h3 className="text-2xl font-poppins font-semibold mb-6 text-foreground">
                Contact Information
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you need rapid prototyping, precision 3D printing, or professional CAD modeling services, 
                we are always here to help bring your vision to reality.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={info.title} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-foreground mb-1">
                      {info.title}
                    </h4>
                    <p className="text-muted-foreground">{info.details}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-card/50 rounded-lg border border-border/50">
              <h4 className="font-poppins font-semibold text-foreground mb-2">
                Why Choose Axis.Oshawa?
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Professional-grade 3D printing technology</li>
                <li>• Experienced CAD modeling engineers</li>
                <li>• Fast turnaround times</li>
                <li>• Competitive pricing</li>
                <li>• Quality guaranteed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;