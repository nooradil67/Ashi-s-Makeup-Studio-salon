import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, CalendarClock } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2670&auto=format&fit=crop" 
          alt="Luxury Salon Interior" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-sans font-semibold tracking-[0.3em] uppercase text-gold-400 mb-4">Experience Luxury</h2>
          <h3 className="text-4xl md:text-6xl font-serif mb-8">Ready for your transformation?</h3>
          <p className="text-lg text-beige-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Book your appointment today and let our expert stylists and makeup artists bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Button size="lg" asChild className="w-full sm:w-auto text-base">
              <a href="https://wa.me/923334577797?text=Hi,%20I%20want%20to%20book%20an%20appointment." target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 w-5 h-5" /> WhatsApp Now
              </a>
            </Button>
            
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-base border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-white">
              <Link to="/contact">
                <CalendarClock className="mr-2 w-5 h-5" /> Book Appointment
              </Link>
            </Button>

            <a href="tel:03334577797" className="group flex items-center space-x-2 text-beige-300 hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full border border-beige-300/30 flex items-center justify-center group-hover:bg-white group-hover:text-charcoal-900 transition-colors">
                <Phone size={18} />
              </div>
              <span className="font-serif text-lg tracking-widest uppercase">Call Now</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
