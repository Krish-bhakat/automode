import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import bmwBefore from '@/assets/portfolio-bmw-before.jpg';
import bmwAfter from '@/assets/portfolio-bmw-after.jpg';

// Import new portfolio images
import sedanBefore from '@/assets/portfolio/sedan-before.jpg';
import sedanAfter from '@/assets/portfolio/sedan-after.jpg';
import suvBefore from '@/assets/portfolio/suv-before.jpg';
import suvAfter from '@/assets/portfolio/suv-after.jpg';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: 'BMW M3 Complete Restoration',
      beforeImage: bmwBefore,
      afterImage: bmwAfter,
      description: 'Full paint correction and ceramic coating application'
    },
    {
      id: 2,
      title: 'Luxury Sedan Premium Detail',
      beforeImage: sedanBefore,
      afterImage: sedanAfter,
      description: 'Premium detailing with paint protection and interior care'
    },
    {
      id: 3,
      title: 'Range Rover Full Service',
      beforeImage: suvBefore,
      afterImage: suvAfter,
      description: 'Interior and exterior complete restoration'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-automotive-surface">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Work <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Witness the transformation of vehicles through our expert detailing services.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Card key={item.id} className="card-automotive-elevated hover-lift group overflow-hidden">
              <div className="before-after-container aspect-[4/3] relative">
                <img
                  src={item.beforeImage}
                  alt={`${item.title} - Before`}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <img
                  src={item.afterImage}
                  alt={`${item.title} - After`}
                  className="after-image w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white text-sm font-medium mb-2">
                      <span className="bg-primary px-2 py-1 rounded text-xs">Before</span>
                      <span className="text-white/70">→</span>
                      <span className="bg-green-500 px-2 py-1 rounded text-xs">After</span>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;