import { MapPin, Calendar, Users, Search } from 'lucide-react'
import { motion } from 'framer-motion'

export default function SearchBooking() {
  return (
    <section className="relative -mt-24 z-20 px-4 max-w-6xl mx-auto">
      <motion.div 
        className="glass dark:glass-dark rounded-3xl p-6 md:p-8 shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-col md:flex-row gap-6 items-center">
          
          {/* Destination */}
          <div className="flex-1 w-full relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Destination
            </label>
            <input 
              type="text" 
              placeholder="Where are you going?"
              className="w-full bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-gray-800 dark:text-gray-200"
            />
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-12 bg-gray-200 dark:bg-gray-700"></div>

          {/* Dates */}
          <div className="flex-1 w-full relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" /> Travel Dates
            </label>
            <input 
              type="text" 
              placeholder="Select dates"
              className="w-full bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-gray-800 dark:text-gray-200"
            />
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-12 bg-gray-200 dark:bg-gray-700"></div>

          {/* Guests */}
          <div className="flex-1 w-full relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" /> Travelers
            </label>
            <select className="w-full bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-gray-800 dark:text-gray-200 appearance-none">
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4+ Guests</option>
            </select>
          </div>

          {/* Search Button */}
          <div className="w-full md:w-auto mt-6 md:mt-0 pt-2 md:pt-6">
            <button className="w-full md:w-16 h-16 bg-primary hover:bg-primary/90 text-white rounded-2xl flex items-center justify-center transition-transform transform hover:scale-105 hover:rotate-3 shadow-lg shadow-primary/30">
              <Search className="h-6 w-6 hidden md:block" />
              <span className="md:hidden font-semibold text-lg flex items-center gap-2">
                <Search className="h-5 w-5" /> Search Tours
              </span>
            </button>
          </div>
          
        </div>
      </motion.div>
    </section>
  )
}
