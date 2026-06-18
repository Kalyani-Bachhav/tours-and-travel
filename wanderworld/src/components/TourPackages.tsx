import { motion } from 'framer-motion'
import { Clock, Users, Check } from 'lucide-react'
import { scrollToSection } from '../lib/scroll'

const packages = [
  {
    id: 1,
    title: 'European Highlights',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop',
    duration: '14 Days',
    groupSize: '10-15',
    price: '$3,499',
    features: ['Flights included', '4-Star Hotels', 'Guided Tours', 'Breakfast'],
  },
  {
    id: 2,
    title: 'Asian Wonders',
    image: 'https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?q=80&w=2070&auto=format&fit=crop',
    duration: '10 Days',
    groupSize: '8-12',
    price: '$2,899',
    features: ['Luxury Train', 'Local Cuisine', 'Temple Visits', 'All Meals'],
  },
  {
    id: 3,
    title: 'Tropical Paradise',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop',
    duration: '7 Days',
    groupSize: '2-4',
    price: '$1,999',
    features: ['Private Villa', 'Snorkeling', 'Spa Treatment', 'Airport Transfer'],
  }
]

export default function TourPackages() {
  return (
    <section id="tours" className="py-24 px-4 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Exclusive <span className="text-gradient">Tour Packages</span>
          </motion.h2>
          <motion.p 
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Carefully crafted itineraries for the ultimate travel experience. Let us handle the details while you enjoy the journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className="bg-gray-50 dark:bg-gray-800/50 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-dark/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-primary shadow-lg">
                  {pkg.price}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{pkg.title}</h3>
                
                <div className="flex items-center gap-6 mb-6 text-gray-600 dark:text-gray-400 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>{pkg.groupSize} People</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="bg-primary/10 p-1 rounded-full">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-4 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-colors duration-300"
                >
                  Book This Package
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
