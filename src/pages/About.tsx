import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    "Certified Professionals",
    "Premium Imported Products",
    "Hygienic Environment",
    "Expert Bridal Team",
    "Affordable Luxury",
    "Client-First Approach"
  ];

  return (
    <div className="pt-24 min-h-screen bg-beige-50">
      {/* Header */}
      <div className="bg-charcoal-900 text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2669&auto=format&fit=crop" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="relative z-10">
            <h1 className="text-5xl font-serif mb-4">Our Story</h1>
            <p className="text-beige-300 max-w-2xl mx-auto font-light px-4">
            Discover the passion and philosophy behind Rawalpindi's premier luxury salon.
            </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-sans font-semibold tracking-[0.2em] uppercase text-gold-600 mb-4">Welcome to</h2>
            <h3 className="text-4xl font-serif text-charcoal-900 mb-6">Ashi's Makeup Studio & Salon</h3>
            <p className="text-charcoal-900/80 leading-relaxed mb-6">
              Located in the heart of Rawalpindi at Gulraiz Phase 3, Ashi's Makeup Studio & Salon is a sanctuary of beauty and elegance. We believe that beauty is not just about how you look, but how you feel.
            </p>
            <p className="text-charcoal-900/80 leading-relaxed mb-8">
              Founded on the principles of excellence and customer satisfaction, our salon has quickly become the destination for those seeking the very best in bridal makeup, hair styling, and skincare. Our founder's vision was simple: to create a luxurious, welcoming space where every client is treated like royalty and walks out feeling confident and empowered.
            </p>
            <Button asChild>
                <Link to="/contact">Book an Appointment</Link>
            </Button>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2669&auto=format&fit=crop" 
              alt="Salon Interior" 
              className="rounded-2xl shadow-2xl"
            />
            {/* Playful decorative element */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-rose-gold-500 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-3xl p-10 lg:p-16 shadow-xl border border-beige-100">
            <h3 className="text-3xl font-serif text-charcoal-900 mb-10 text-center">Why Choose Us</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {values.map((value, idx) => (
                    <div key={idx} className="flex items-center space-x-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-600">
                            <Check size={20} />
                        </div>
                        <span className="font-sans font-medium text-charcoal-900">{value}</span>
                    </div>
                ))}
            </div>
            
            <div className="mt-16 text-center border-t border-beige-100 pt-16">
                <h3 className="text-2xl font-serif text-charcoal-900 mb-4">Our Beauty Philosophy</h3>
                <p className="text-charcoal-900/70 max-w-3xl mx-auto italic font-serif text-lg leading-relaxed">
                    "We don't just change how you look; we elevate how you feel. By combining premium imported products with expert techniques, we ensure every transformation is not only beautiful but healthy for your hair and skin."
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}
