import React from 'react';
import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1771&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1760&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512496015851-a1c8485292ae?q=80&w=1770&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1770&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1770&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1736&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2669&auto=format&fit=crop"
  ];

  return (
    <div className="pt-24 min-h-screen bg-beige-50">
      {/* Header */}
      <div className="bg-charcoal-900 text-white py-20 text-center relative overflow-hidden">
        <h1 className="text-5xl font-serif mb-4 relative z-10">Our Portfolio</h1>
        <p className="text-beige-300 max-w-2xl mx-auto font-light px-4 relative z-10">
          A glimpse into the stunning transformations crafted by our expert team.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`relative group overflow-hidden rounded-lg shadow-sm ${idx === 0 || idx === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img 
                src={src} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-full object-cover aspect-square md:aspect-auto min-h-[250px] transform group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/20 transition-colors duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
