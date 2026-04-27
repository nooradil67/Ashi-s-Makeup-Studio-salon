import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';

export default function Services() {
  const serviceCategories = [
    {
      id: "bridal",
      title: "Bridal & Party Makeup",
      image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1771&auto=format&fit=crop",
      description: "Our signature makeup services guarantee a flawless, long-lasting look that enhances your natural beauty.",
      items: [
        { name: "Signature Bridal Makeup", price: "Contact for pricing", duration: "3-4 hours" },
        { name: "Valima / Reception Makeup", price: "Contact for pricing", duration: "3 hours" },
        { name: "Mehndi Makeup", price: "Contact for pricing", duration: "2-3 hours" },
        { name: "Party Glam Makeup", price: "Rs. 8,000+", duration: "1-2 hours" },
      ]
    },
    {
      id: "hair",
      title: "Hair Styling & Treatments",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1760&auto=format&fit=crop",
      description: "From elegant updos to transformative keratin treatments, our hair experts handle it all with precision.",
      items: [
        { name: "Advanced Haircut & Wash", price: "Rs. 3,500+", duration: "1 hour" },
        { name: "Keratin / Protein Treatment", price: "Rs. 15,000+", duration: "3-4 hours" },
        { name: "Balayage / Ombre / Highlights", price: "Rs. 12,000+", duration: "3-5 hours" },
        { name: "Bridal / Party Hair Styling", price: "Rs. 4,500+", duration: "1-2 hours" },
      ]
    },
    {
      id: "skincare",
      title: "Facials & Skincare",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1770&auto=format&fit=crop",
      description: "Rejuvenate your skin with our premium facials designed to hydrate, brighten, and restore.",
      items: [
        { name: "Signature Hydra Facial", price: "Rs. 8,500", duration: "1.5 hours" },
        { name: "Whitening / Glowing Facial", price: "Rs. 5,500", duration: "1 hour" },
        { name: "Acne Treatment Facial", price: "Rs. 6,000", duration: "1.5 hours" },
        { name: "Dermaplaning", price: "Rs. 4,000", duration: "45 mins" },
      ]
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-beige-50">
      {/* Header */}
      <div className="bg-charcoal-900 text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm z-10"></div>
          <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop" className="w-full h-full object-cover" alt="Services Background" />
        </div>
        <div className="relative z-20">
          <h1 className="text-5xl font-serif mb-4">Our Services</h1>
          <p className="text-beige-300 max-w-2xl mx-auto font-light px-4">
            A comprehensive menu of luxury beauty treatments tailored to perfection.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {serviceCategories.map((category, idx) => (
          <motion.div 
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col lg:flex-row gap-12 mb-24 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-serif text-charcoal-900 mb-4">{category.title}</h2>
              <p className="text-charcoal-900/70 mb-8 leading-relaxed">
                {category.description}
              </p>

              <div className="space-y-6">
                {category.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-end border-b border-beige-200 pb-2">
                    <div>
                      <h4 className="font-sans font-medium text-charcoal-900">{item.name}</h4>
                      <p className="text-xs text-charcoal-900/50 uppercase tracking-wider">{item.duration}</p>
                    </div>
                    <div className="text-gold-600 font-serif font-semibold">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button asChild>
                  <Link to={`/contact?service=${encodeURIComponent(category.title)}`}>Book Now</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Banner */}
        <div className="bg-gold-500 rounded-3xl p-10 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-serif mb-4">Don't see what you're looking for?</h3>
                <p className="text-beige-100 max-w-2xl mx-auto mb-8 font-light">
                    We offer custom packages for brides, parties, and regular maintenance. Contact us on WhatsApp for a personalized consultation.
                </p>
                <Button asChild variant="secondary" size="lg">
                    <a href="https://wa.me/923334577797" target="_blank" rel="noreferrer">
                        Chat with our Experts
                    </a>
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
