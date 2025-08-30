import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Michael Johnson',
      service: 'Premium Detail',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      text: 'Absolutely incredible service! My BMW looks better than the day I bought it. The attention to detail is unmatched.'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      service: 'Full Restoration',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612c7c1?w=80&h=80&fit=crop&crop=face',
      text: 'AutoMode transformed my car completely. The ceramic coating they applied has kept my vehicle looking pristine for months.'
    },
    {
      id: 3,
      name: 'David Rodriguez',
      service: 'Basic Wash',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
      text: 'Professional, reliable, and affordable. I bring my car here monthly and they never disappoint. Highly recommended!'
    },
    {
      id: 4,
      name: 'Emily Watson',
      service: 'Premium Detail',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
      text: 'The team at AutoMode is fantastic. They treated my classic Mustang with such care and expertise. Outstanding results!'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '5★', label: 'Average Rating' }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about our services.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="card-automotive-elevated">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <Button
                  onClick={prevTestimonial}
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 rounded-full border border-automotive-border hover:bg-accent"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>

                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentTestimonial ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>

                <Button
                  onClick={nextTestimonial}
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 rounded-full border border-automotive-border hover:bg-accent"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <blockquote className="text-xl md:text-2xl text-foreground mb-6 italic leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                <div className="flex justify-center mb-4">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>

                <div className="text-center">
                  <p className="font-semibold text-lg">{testimonials[currentTestimonial].name}</p>
                  <p className="text-muted-foreground">
                    {testimonials[currentTestimonial].service} Customer
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;