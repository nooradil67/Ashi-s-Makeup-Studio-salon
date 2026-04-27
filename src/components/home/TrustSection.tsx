import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Users, Award } from 'lucide-react';

export default function TrustSection() {
  const stats = [
    {
      icon: <Star className="w-8 h-8 text-gold-500" fill="currentColor" />,
      value: "4.9",
      label: "Google Rating",
      subtext: "Based on 49+ reviews"
    },
    {
      icon: <Users className="w-8 h-8 text-gold-500" />,
      value: "5k+",
      label: "Happy Clients",
      subtext: "Served with love"
    },
    {
      icon: <Award className="w-8 h-8 text-gold-500" />,
      value: "10+",
      label: "Years Experience",
      subtext: "In beauty & bridal"
    },
    {
      icon: <MapPin className="w-8 h-8 text-gold-500" />,
      value: "Top",
      label: "Location",
      subtext: "Gulraiz Phase 3"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center p-6 rounded-2xl glass hover:shadow-lg hover:bg-white/60 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/80 shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-serif font-semibold text-charcoal-900 mb-2">{stat.value}</h3>
              <p className="font-semibold text-charcoal-900 uppercase tracking-[0.1em] text-[10px] mb-1">{stat.label}</p>
              <p className="text-xs text-charcoal-900/60 font-sans opacity-70">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
