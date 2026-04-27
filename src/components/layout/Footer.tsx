import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-beige-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col inline-block">
              <span className="font-serif text-3xl tracking-widest text-gold-500 font-semibold uppercase">
                Ashi's
              </span>
              <span className="text-xs tracking-[0.2em] uppercase font-sans text-beige-300">
                Makeup Studio & Salon
              </span>
            </Link>
            <p className="font-sans text-sm leading-relaxed text-beige-300 max-w-sm">
              Luxury hair, makeup, skincare and bridal services crafted to make you look your absolute best. 
              Rawalpindi's premier destination for beauty transformations.
            </p>
            <div className="flex space-x-4">
              {/* Note: Update social links when available */}
              <a href="#" className="w-10 h-10 rounded-full border border-beige-500/30 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-all text-beige-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-beige-500/30 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-all text-beige-300">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Explore</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li>
                <Link to="/" className="text-beige-300 hover:text-gold-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-beige-300 hover:text-gold-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-beige-300 hover:text-gold-400 transition-colors">Our Services</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-beige-300 hover:text-gold-400 transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-beige-300 hover:text-gold-400 transition-colors">Client Reviews</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li className="flex items-start space-x-3 text-beige-300">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <span>Gulraiz Phase 3, near Laal Qila Marquee<br />Rawalpindi, Pakistan</span>
              </li>
              <li className="flex items-center space-x-3 text-beige-300">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span>0333-4577797</span>
              </li>
              <li className="flex items-center space-x-3 text-beige-300">
                <MessageCircle size={18} className="text-gold-500 shrink-0" />
                <a href="https://wa.me/923334577797" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition-colors">WhatsApp Us</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Working Hours</h4>
            <ul className="space-y-4 font-sans text-sm text-beige-300">
              <li className="flex justify-between border-b border-beige-500/20 pb-2">
                <span>Mon - Sun</span>
                <span>11:00 AM - 9:00 PM</span>
              </li>
              <li className="pt-2">
                <span className="italic block text-gold-400 mb-2"> Appointments highly recommended.</span>
                <Link to="/contact" className="inline-block mt-2 text-gold-500 font-medium uppercase tracking-wider text-xs border-b border-gold-500 pb-0.5 hover:text-white hover:border-white transition-colors">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-beige-500/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-sans text-beige-400">
          <p>&copy; {new Date().getFullYear()} Ashi's Makeup Studio & Salon. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-gold-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
