import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Car, Bike, Wrench, Sparkles, Shield, Zap } from 'lucide-react';

// Import service images
import normalWashImg from '@/assets/services/normal-wash.jpg';
import proWashImg from '@/assets/services/pro-wash.jpg';
import detailProWashImg from '@/assets/services/detail-pro-wash.jpg';
import deepInteriorImg from '@/assets/services/deep-interior.jpg';
import engineBayImg from '@/assets/services/engine-bay.jpg';
import oneStepCompoundImg from '@/assets/services/one-step-compound.jpg';
import threeStepCompoundImg from '@/assets/services/three-step-compound.jpg';
import ceramicCoatingImg from '@/assets/services/ceramic-coating.jpg';
import grapheneCoatingImg from '@/assets/services/graphene-coating.jpg';
import underbodyCoatingImg from '@/assets/services/underbody-coating.jpg';

const Services = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const services = [
    {
      id: 'normal-wash',
      title: 'Normal Wash',
      duration: '45 min',
      category: 'Car & Bike',
      icon: Car,
      image: normalWashImg,
      description: 'Basic exterior wash and interior vacuum',
      features: ['Exterior hand wash', 'Wheel cleaning', 'Interior vacuum', 'Window cleaning']
    },
    {
      id: 'pro-wash',
      title: 'Pro Wash',
      duration: '1.5 hours',
      category: 'Car & Bike',
      icon: Sparkles,
      image: proWashImg,
      description: 'Enhanced wash with tire shine and interior wipe',
      features: ['Everything in Normal Wash', 'Tire shine', 'Dashboard cleaning', 'Door jamb cleaning'],
      popular: true
    },
    {
      id: 'detail-pro-wash',
      title: 'Detail Pro Wash',
      duration: '3 hours',
      category: 'Car',
      icon: Car,
      image: detailProWashImg,
      description: 'Comprehensive detailing service',
      features: ['Everything in Pro Wash', 'Clay bar treatment', 'Paint correction', 'Interior deep clean', 'Leather conditioning']
    },
    {
      id: 'deep-interior',
      title: 'Deep Interior Cleaning',
      duration: '2 hours',
      category: 'Car',
      icon: Wrench,
      image: deepInteriorImg,
      description: 'Thorough interior restoration',
      features: ['Steam cleaning', 'Stain removal', 'Odor elimination', 'UV protection', 'Fabric conditioning']
    },
    {
      id: 'engine-bay',
      title: 'Engine Bay Cleaning/DeGreasing',
      duration: '1.5 hours',
      category: 'Car',
      icon: Wrench,
      image: engineBayImg,
      description: 'Complete engine bay restoration',
      features: ['Engine degreasing', 'Component cleaning', 'Protective coating', 'Hose and belt care']
    },
    {
      id: 'one-step-compound',
      title: '1Step Compounding',
      duration: '4 hours',
      category: 'Car & Bike',
      icon: Sparkles,
      image: oneStepCompoundImg,
      description: 'Single-stage paint correction',
      features: ['Scratch removal', 'Swirl mark elimination', 'Paint enhancement', 'Protective sealant']
    },
    {
      id: 'three-step-compound',
      title: '3Step Compounding',
      duration: '8 hours',
      category: 'Car',
      icon: Sparkles,
      image: threeStepCompoundImg,
      description: 'Professional multi-stage paint correction',
      features: ['Heavy correction', 'Polishing', 'Finishing', 'Paint perfection', 'Long-term protection']
    },
    {
      id: 'ceramic-coating',
      title: 'Ceramic Coating',
      duration: '6 hours',
      category: 'Car & Bike',
      icon: Shield,
      image: ceramicCoatingImg,
      description: 'Advanced paint protection technology',
      features: ['9H hardness coating', 'Hydrophobic properties', '2-year warranty', 'UV protection']
    },
    {
      id: 'graphene-coating',
      title: 'Graphene Coating',
      duration: '8 hours',
      category: 'Car & Bike',
      icon: Zap,
      image: grapheneCoatingImg,
      description: 'Next-generation coating technology',
      features: ['Superior durability', 'Self-healing properties', '5-year warranty', 'Ultimate protection']
    },
    {
      id: 'silencer-underbody',
      title: 'Silencer and Underbody Coating',
      duration: '4 hours',
      category: 'Car',
      icon: Shield,
      image: underbodyCoatingImg,
      description: 'Complete underbody protection',
      features: ['Rust prevention', 'Sound dampening', 'Corrosion resistance', 'Extended vehicle life']
    }
  ];

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes('Bike')) return <Bike className="w-4 h-4" />;
    return <Car className="w-4 h-4" />;
  };

  const getCategoryColor = (category: string) => {
    if (category === 'Car & Bike') return 'bg-primary/10 text-primary';
    if (category === 'Car') return 'bg-green-500/10 text-green-500';
    return 'bg-blue-500/10 text-blue-500';
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Professional <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive automotive detailing services for cars and bikes, from basic cleaning to advanced protection coatings.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            const isSelected = selectedServices.includes(service.id);
            
            return (
              <Card 
                key={service.id} 
                className={`card-automotive hover-lift cursor-pointer transition-all duration-300 relative ${
                  isSelected ? 'border-primary bg-primary/5' : ''
                } ${service.popular ? 'border-primary' : ''}`}
                onClick={() => toggleService(service.id)}
              >
                {service.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {getCategoryIcon(service.category)}
                    <Badge className={`text-xs ${getCategoryColor(service.category)}`}>
                      {service.category}
                    </Badge>
                  </div>
                  
                  <CardDescription className="text-sm mb-3">
                    {service.description}
                  </CardDescription>
                  
                  <div className="flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Duration: {service.duration}</span>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full transition-all duration-300 ${
                      isSelected 
                        ? 'btn-automotive-primary' 
                        : 'btn-automotive-secondary'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'Select Service'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Selected Services Summary */}
        {selectedServices.length > 0 && (
          <div className="mt-12 text-center">
            <Card className="card-automotive max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-lg">Selected Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {selectedServices.map((serviceId) => {
                    const service = services.find(s => s.id === serviceId);
                    return service ? (
                      <div key={serviceId} className="flex justify-between text-sm">
                        <span>{service.title}</span>
                        <span className="text-muted-foreground">{service.duration}</span>
                      </div>
                    ) : null;
                  })}
                </div>
                <hr className="border-automotive-border mb-4" />
                <div className="text-center text-primary font-bold">
                  {selectedServices.length} Service{selectedServices.length !== 1 ? 's' : ''} Selected
                </div>
                <Button 
                  className="w-full mt-4 btn-automotive-primary"
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Book Selected Services
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;