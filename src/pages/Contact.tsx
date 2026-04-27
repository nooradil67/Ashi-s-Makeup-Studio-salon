import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API.
    // For now, we can redirect to WhatsApp with the formatted message.
    const text = `Hi, I want to book an appointment.\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nDate: ${formData.date}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/923334577797?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="pt-24 min-h-screen bg-beige-50">
      {/* Header */}
      <div className="bg-charcoal-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif mb-4">Contact Us</h1>
        <p className="text-beige-300 max-w-2xl mx-auto font-light px-4">
          We'd love to hear from you. Book your appointment or get in touch for any inquiries.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <div>
            <h2 className="text-3xl font-serif text-charcoal-900 mb-8">Visit Our Salon</h2>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start space-x-4">
                <MapPin className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h3 className="font-sans font-semibold uppercase tracking-widest text-sm mb-1">Location</h3>
                  <p className="text-charcoal-900/70">Gulraiz Phase 3, near Laal Qila Marquee<br />Rawalpindi, Pakistan</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h3 className="font-sans font-semibold uppercase tracking-widest text-sm mb-1">Phone</h3>
                  <p className="text-charcoal-900/70">0333-4577797</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h3 className="font-sans font-semibold uppercase tracking-widest text-sm mb-1">Business Hours</h3>
                  <p className="text-charcoal-900/70">Monday - Sunday<br />11:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden shadow-inner">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.288!2d73.08!3d33.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM2JzAwLjAiTiA3M8KwMDQnNDguMCJF!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ashi's Makeup Studio Map"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-beige-100">
            <h2 className="text-3xl font-serif text-charcoal-900 mb-8">Book an Appointment</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold tracking-wide uppercase text-charcoal-900 mb-2">Full Name</label>
                  <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-beige-50 border border-beige-200 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors" placeholder="Jane Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold tracking-wide uppercase text-charcoal-900 mb-2">Phone Number</label>
                  <input required type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-beige-50 border border-beige-200 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors" placeholder="0300-0000000" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="whatsapp" className="block text-xs font-semibold tracking-wide uppercase text-charcoal-900 mb-2">WhatsApp (Optional)</label>
                  <input type="tel" id="whatsapp" name="whatsapp" value={formData.whatsapp} onChange={handleChange} className="w-full px-4 py-3 bg-beige-50 border border-beige-200 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors" placeholder="Same as phone" />
                </div>
                <div>
                  <label htmlFor="date" className="block text-xs font-semibold tracking-wide uppercase text-charcoal-900 mb-2">Preferred Date</label>
                  <input required type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-4 py-3 bg-beige-50 border border-beige-200 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors" />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-semibold tracking-wide uppercase text-charcoal-900 mb-2">Service Required</label>
                <select required id="service" name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 bg-beige-50 border border-beige-200 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors appearance-none">
                  <option value="">Select a service...</option>
                  <option value="Bridal Makeup">Bridal Makeup</option>
                  <option value="Party Makeup">Party Makeup</option>
                  <option value="Hair Styling & Cutting">Hair Styling & Cutting</option>
                  <option value="Hair Color & Keratin">Hair Color & Keratin</option>
                  <option value="Facial & Skincare">Facial & Skincare</option>
                  <option value="Nail Services">Nail Services</option>
                  <option value="Other">Other (Please specify below)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold tracking-wide uppercase text-charcoal-900 mb-2">Message or Special Requests</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-beige-50 border border-beige-200 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors resize-none" placeholder="Any specific requirements..."></textarea>
              </div>

              <Button type="submit" className="w-full h-14 text-base">
                <Send className="w-5 h-5 mr-2" /> Submit Booking Request
              </Button>
              
              <p className="text-xs text-center text-charcoal-900/60 mt-4">
                By submitting this form, you will be redirected to WhatsApp to confirm your booking.
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
