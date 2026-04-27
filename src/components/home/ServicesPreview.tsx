import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Scissors, Sparkles, Smile, Droplets, SprayCan as Spray, Palette } from 'lucide-react';

const services = [
  {
    title: "Hair Styling",
    description: "Expert cuts, blowouts, and styling for any occasion.",
    icon: <Scissors className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1760&auto=format&fit=crop"
  },
  {
    title: "Bridal Makeup",
    description: "Flawless, long-lasting makeup for your special day.",
    icon: <Sparkles className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1771&auto=format&fit=crop"
  },
  {
    title: "Party Makeup",
    description: "Glamorous looks tailored to your unique style.",
    icon: <Palette className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1512496015851-a1c8485292ae?q=80&w=1770&auto=format&fit=crop"
  },
  {
    title: "Facials & Skincare",
    description: "Rejuvenating treatments for glowing, healthy skin.",
    icon: <Smile className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1770&auto=format&fit=crop"
  },
  {
    title: "Hydrafacial",
    description: "Deep cleansing and hydration for a radiant complexion.",
    icon: <Droplets className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1770&auto=format&fit=crop"
  },
  {
    title: "Hair Color & Keratin",
    description: "Premium coloring, balayage, and smoothing treatments.",
    icon: <Spray className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1736&auto=format&fit=crop"
  }
];

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-sans font-semibold tracking-[0.2em] uppercase text-gold-600 mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-charcoal-900 mb-6">Signature Services</h3>
          <div className="w-24 h-px bg-gold-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              </div>
              
              <div className="absolute bottom-0 w-full p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="text-gold-400">
                    {service.icon}
                  </div>
                  <h4 className="text-2xl font-serif">{service.title}</h4>
                </div>
                <p className="text-beige-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button asChild size="lg" variant="outline" className="border-charcoal-900 text-charcoal-900 hover:bg-charcoal-900 hover:text-white">
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
