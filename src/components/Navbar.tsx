import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';
const navLinks = [
{
  name: 'About',
  href: '#about'
},
{
  name: 'Work',
  href: '#work'
},
{
  name: 'Capabilities',
  href: '#capabilities'
},
{
  name: 'Contact',
  href: '#contact'
}];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-stone-950/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 py-4' : 'bg-transparent py-6'}`}>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="text-2xl font-serif italic font-medium text-stone-900 dark:text-stone-50">
            
            AC
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-sans tracking-wide lowercase text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-colors relative group">
              
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-stone-900 dark:bg-stone-50 transition-all duration-300 group-hover:w-full origin-left" />
              </a>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-50 transition-colors"
              aria-label="Toggle theme">
              
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{
                    opacity: 0,
                    rotate: -90
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90
                  }}
                  transition={{
                    duration: 0.2
                  }}>
                  
                  {theme === 'dark' ?
                  <Sun size={18} strokeWidth={1.5} /> :

                  <Moon size={18} strokeWidth={1.5} />
                  }
                </motion.div>
              </AnimatePresence>
            </button>
          </nav>

          {/* Mobile Menu Toggle & Theme */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-50 transition-colors"
              aria-label="Toggle theme">
              
              {theme === 'dark' ?
              <Sun size={20} strokeWidth={1.5} /> :

              <Moon size={20} strokeWidth={1.5} />
              }
            </button>
            <button
              className="text-stone-900 dark:text-stone-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu">
              
              {mobileMenuOpen ?
              <X size={24} strokeWidth={1.5} /> :

              <Menu size={24} strokeWidth={1.5} />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="absolute top-full left-0 right-0 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 overflow-hidden md:hidden">
          
            <div className="flex flex-col px-6 py-6 gap-6">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-sans tracking-wide lowercase text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-colors">
              
                  {link.name}
                </a>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}