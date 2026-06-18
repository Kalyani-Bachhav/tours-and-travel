import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Plane } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../lib/utils'
import { scrollToSection } from '../lib/scroll'

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Destinations', target: 'destinations' },
    { name: 'Tours', target: 'tours' },
    { name: 'Gallery', target: 'gallery' },
    { name: 'Contact', target: 'contact' },
  ]

  const handleNavClick = (target: string) => {
    scrollToSection(target)
    setMobileMenuOpen(false)
  }

  return (
    <nav className={cn(
      'fixed w-full z-50 transition-all duration-300',
      isScrolled ? 'glass py-4 dark:glass-dark' : 'bg-transparent py-6'
    )}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo — scrolls to top */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 group cursor-pointer">
          <Plane className="h-8 w-8 text-primary group-hover:-rotate-12 transition-transform duration-300" />
          <span className={cn(
            'text-2xl font-bold tracking-tight',
            isScrolled ? 'text-gray-900 dark:text-white' : 'text-white drop-shadow-md'
          )}>
            Wander<span className="text-primary">World</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <button 
                  onClick={() => handleNavClick(link.target)}
                  className={cn(
                    'text-sm font-medium hover:text-primary transition-colors cursor-pointer',
                    isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-white drop-shadow-sm'
                  )}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center gap-4 border-l border-gray-300/30 pl-4">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                "p-2 rounded-full hover:bg-white/20 transition-colors",
                isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-white'
              )}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-primary/30"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={cn(
            "md:hidden p-2 rounded-md",
            isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'
          )}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass dark:glass-dark border-t border-white/10 mt-4 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button 
                  key={link.name}
                  onClick={() => handleNavClick(link.target)}
                  className="text-left text-gray-800 dark:text-gray-200 font-medium py-2 border-b border-gray-200 dark:border-gray-700/50 cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
              <div className="flex justify-between items-center mt-4">
                <button 
                  onClick={() => setDarkMode(!darkMode)}
                  className="flex items-center gap-2 text-gray-800 dark:text-gray-200"
                >
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <button 
                  onClick={() => handleNavClick('contact')}
                  className="bg-primary text-white px-6 py-2 rounded-full font-medium"
                >
                  Book Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
