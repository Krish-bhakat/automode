import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    year: '',
    brand: '',
    model: '',
    servicePackage: ''
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [date, setDate] = useState<Date>();

  const services = [
    { id: 'normal-wash', name: 'Normal Wash (Car & Bike)' },
    { id: 'pro-wash', name: 'Pro Wash (Car & Bike)' },
    { id: 'detail-pro-wash', name: 'Detail Pro Wash (Car)' },
    { id: 'deep-interior', name: 'Deep Interior Cleaning (Car)' },
    { id: 'engine-bay', name: 'Engine Bay Cleaning/DeGreasing (Car)' },
    { id: 'one-step-compound', name: '1Step Compounding (Car & Bike)' },
    { id: 'three-step-compound', name: '3Step Compounding (Car)' },
    { id: 'ceramic-coating', name: 'Ceramic Coating (Car & Bike)' },
    { id: 'graphene-coating', name: 'Graphene Coating (Car & Bike)' },
    { id: 'silencer-underbody', name: 'Silencer and Underbody Coating (Car)' }
  ];


  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Booking submitted:', { ...formData, selectedServices });
  };

  return (
    <section id="contact" className="py-20 bg-automotive-surface">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Book Your <span className="text-gradient">Appointment</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your vehicle? Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="card-automotive">
                <CardHeader>
                  <CardTitle className="text-2xl">Appointment Details</CardTitle>
                  <CardDescription>
                    Please fill out all required fields to schedule your service.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-8" action='https://script.google.com/macros/s/AKfycbyWvPhRxtSNhs1NIsUVfm-9A6jG2tcBQyTQDNJuaJbr44-quQeYhuRBYpW2H5CGAmF2FA/exec' method='POST'>
                    {/* Personal Information */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Vehicle Information */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Vehicle Information</h3>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="year">Year *</Label>
                          <Input
                            id="year"
                            name="year"
                            placeholder="2020"
                            value={formData.year}
                            onChange={(e) => setFormData({...formData, year: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="brand">Brand *</Label>
                          <Input
                            id="brand"
                            name="brand"
                            placeholder="BMW"
                            value={formData.brand}
                            onChange={(e) => setFormData({...formData, brand: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="model">Model *</Label>
                          <Input
                            id="model"
                            name="model"
                            placeholder="M3"
                            value={formData.model}
                            onChange={(e) => setFormData({...formData, model: e.target.value})}
                            className="mt-1"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Selected Services */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Select Services *</h3>
                      <div className="space-y-3">
                        {services.map((service) => (
                          <div
                            key={service.id}
                            className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                              selectedServices.includes(service.id)
                                ? 'border-primary bg-primary/5'
                                : 'border-automotive-border hover:border-primary/50'
                            }`}
                            onClick={() => toggleService(service.id)}
                          >
                            <div className="flex items-center space-x-3">
                              <input
                                type="checkbox"
                                name={service.id}
                                checked={selectedServices.includes(service.id)}
                                onChange={() => toggleService(service.id)}
                                className="w-4 h-4 text-primary bg-transparent border-automotive-border rounded focus:ring-primary"
                              />
                              <div>
                                <div className="font-medium">{service.name}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button type="submit" className="w-full btn-automotive-primary py-3 text-lg">
                      Book Appointment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Service Summary */}
            <div className="lg:col-span-1">
              <Card className="card-automotive sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl">Service Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedServices.map((serviceId) => {
                      const service = services.find(s => s.id === serviceId);
                      return service ? (
                        <div key={serviceId} className="flex justify-between text-sm">
                          <span className="text-xs">{service.name}</span>
                          <span className="text-primary">✓</span>
                        </div>
                      ) : null;
                    })}

                    {selectedServices.length > 0 && (
                      <>
                        <hr className="border-automotive-border" />
                        <div className="text-center text-primary font-bold">
                          {selectedServices.length} Service{selectedServices.length !== 1 ? 's' : ''} Selected
                        </div>
                      </>
                    )}

                    {selectedServices.length === 0 && (
                      <p className="text-muted-foreground text-sm">Select services for your appointment</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;