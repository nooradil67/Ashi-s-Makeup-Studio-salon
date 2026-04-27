import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Fatima Ali",
      rating: 5,
      date: "2 months ago",
      text: "Got my bridal makeup done from Ashi's and it was the best decision! The base was flawless, eye makeup was exactly what I wanted, and it stayed perfect all night. Highly recommend for any bride-to-be."
    },
    {
      name: "Ayesha Khan",
      rating: 5,
      date: "1 month ago",
      text: "The salon environment is very hygienic and the staff is super professional. Had a hydrafacial and keratin treatment. The results are amazing. Definitely my go-to salon in Rawalpindi now."
    },
    {
      name: "Zainab Malik",
      rating: 5,
      date: "3 weeks ago",
      text: "Amazing party makeup! I received so many compliments. The products they use are high quality and don't feel heavy on the skin. The hairstyling was also on point."
    },
    {
      name: "Sara Ahmed",
      rating: 5,
      date: "2 months ago",
      text: "Very professional and friendly staff. They listen to what you want and deliver exactly that. The prices are also very reasonable for the luxury experience they provide."
    },
    {
      name: "Maham Tariq",
      rating: 5,
      date: "4 months ago",
      text: "Best salon in Gulraiz phase 3. I get all my regular services done here. Their manicures and pedicures are so relaxing. Love the ambiance!"
    },
    {
      name: "Khadija Noor",
      rating: 4,
      date: "1 month ago",
      text: "Great experience overall. The haircut I got was exactly what I showed them in the reference picture. Will definitely visit again for hair coloring."
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-beige-50">
      {/* Header */}
      <div className="bg-charcoal-900 text-white py-20 text-center relative overflow-hidden">
        <h1 className="text-5xl font-serif mb-4 relative z-10">Client Testimonials</h1>
        <p className="text-beige-300 max-w-2xl mx-auto font-light px-4 relative z-10">
          Hear what our beautiful clients have to say about their experience at Ashi's Makeup Studio & Salon.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Google Rating Summary */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
            <div className="flex items-center space-x-2 mb-2">
                <span className="text-5xl font-serif text-charcoal-900">4.9</span>
                <div className="flex flex-col items-start">
                    <div className="flex text-gold-500">
                        <Star fill="currentColor" size={20} />
                        <Star fill="currentColor" size={20} />
                        <Star fill="currentColor" size={20} />
                        <Star fill="currentColor" size={20} />
                        <Star fill="currentColor" size={20} />
                    </div>
                    <span className="text-xs text-charcoal-900/60 uppercase tracking-widest mt-1">Based on 49+ Reviews</span>
                </div>
            </div>
            <p className="text-charcoal-900/80">Reviews from Google Business Profile</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-beige-100 hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 text-beige-200 w-10 h-10 transform rotate-180 opacity-50" />
              
              <div className="flex text-gold-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill={i < review.rating ? "currentColor" : "none"} size={16} />
                ))}
              </div>
              
              <p className="text-charcoal-900/80 mb-6 italic leading-relaxed min-h-[100px]">
                "{review.text}"
              </p>
              
              <div className="flex items-center justify-between border-t border-beige-100 pt-4">
                <span className="font-serif font-semibold text-lg text-charcoal-900">{review.name}</span>
                <span className="text-xs text-charcoal-900/50">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
