import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-beige-50">
      {/* Background with parallax effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-beige-50/95 via-beige-50/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-gold-200"
          >
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-700">Top Rated in Rawalpindi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif text-charcoal-900 leading-tight mb-6"
          >
            Ashi's Makeup Studio &amp; <span className="text-gold-600 block italic">Premium Salon</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-charcoal-900/80 mb-10 max-w-xl font-light"
          >
            Luxury hair, makeup, skincare and bridal services crafted to make you look your absolute best.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" asChild className="group text-base shadow-xl">
              <Link to="/contact">
                Book Assignment
                <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-white/50 backdrop-blur-sm border-gold-300 text-gold-800 hover:bg-gold-50 text-base">
              <a href="https://wa.me/923334577797?text=Hi,%20I%20want%20to%20book%20an%20appointment." target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 w-5 h-5" /> Chat on WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="ghost" asChild className="text-charcoal-900 hover:bg-white/50 backdrop-blur-sm text-base">
              <Link to="/services">
                View Services
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator overlay */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
