import { Button } from '@/components/ui/button';
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';

// Paste your Google Maps EMBED URL below (from "Share" → "Embed a map" → copy iframe src)
const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3706.5853915970933!2d87.32179577538267!3d23.498565878842975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f7712c1ccd33b9%3A0xe9301922fe1c0ba2!2sAuToMoDe%20%7C%20Wash%20%7C%20Paint%20Detailing%7C%20Ceramic%20Coating%20%7C%20Restoration!5e1!3m2!1sen!2sus!4v1756383083781!5m2!1sen!2sus";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' }
  ];

  const services = [
    'Basic Wash',
    'Premium Detail',
    'Full Restoration',
    'Paint Protection Film',
    'Ceramic Coating',
    'Headlight Restoration'
  ];

  const businessHours = [
    'Monday - Sunday: 9:30 AM - 7:00 PM',
    'Thursday: Closed'
  ];

  return (
    <footer className="bg-card border-t border-automotive-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">AuToMoDe</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Professional automotive detailing services that restore your vehicle's shine and protect its value with meticulous care and attention to detail.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 rounded-full border border-automotive-border hover:border-primary hover:bg-primary/10">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 rounded-full border border-automotive-border hover:border-primary hover:bg-primary/10">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact & Location</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-muted-foreground">
                  ROAD NO 76, AESBY, Industrial Area, Durgapur,<br />
                  NetajiColony, West Bengal 713201
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-muted-foreground">093323 23813</p>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-muted-foreground">companyautomode@gmail.com</p>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  {businessHours.map((hours, index) => (
                    <p key={index} className="text-muted-foreground text-sm">
                      {hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mt-12">
          <h4 className="text-lg font-semibold mb-4">Find Us</h4>
          <div className="relative w-full h-64 rounded-lg overflow-hidden border border-automotive-border">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AutoShine Pro Location"
            ></iframe>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-automotive-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 AutoShine Pro. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm mt-2 md:mt-0">
              Designed with ❤️ by AutoMode Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;