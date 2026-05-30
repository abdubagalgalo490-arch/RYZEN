import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-12">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-20">
          {/* Left Column: Typography */}
          <motion.div
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              ease: 'easeOut'
            }}
            className="w-full md:w-[60%] flex flex-col items-start">
            
            <div className="flex items-center gap-3 mb-8">
              <span className="w-4 h-[1px] bg-stone-400 dark:bg-stone-600"></span>
              <span className="font-sans uppercase tracking-widest text-xs text-stone-500 dark:text-stone-400 flex items-center gap-2">
                Software Engineer
                <span className="w-1 h-1 rounded-full bg-accent"></span>
                Available for new work
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight text-stone-900 dark:text-stone-50 leading-[0.9] mb-8">
              Galgalo<span className="text-accent">.</span>
            </h1>

            <p className="text-lg md:text-xl text-stone-600 dark:text-stone-400 max-w-md leading-relaxed mb-12 font-sans font-light">
              I build thoughtful, scalable software at the intersection of
              design and engineering. Currently focused on AI-driven tools and
              modern web platforms.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a
                href="#work"
                className="group px-6 py-3 bg-stone-900 text-stone-50 dark:bg-stone-50 dark:text-stone-900 font-sans text-sm tracking-wide transition-colors hover:bg-stone-800 dark:hover:bg-stone-200 flex items-center gap-2">
                
                Selected Work
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform" />
                
              </a>
              <a
                href="#contact"
                className="group font-sans text-sm tracking-wide text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-colors relative">
                
                Get in touch
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-stone-900 dark:bg-stone-50 transition-all duration-300 group-hover:w-full" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Photo */}
          <motion.div
            initial={{
              opacity: 0,
              y: 12
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              ease: 'easeOut',
              delay: 0.2
            }}
            className="w-full md:w-[40%] flex flex-col items-start md:items-end">
            
            <div className="relative w-full max-w-[400px] aspect-square mb-4">
              {/* Replace with your professional photo */}
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop"
                alt="Alex Chen Portrait"
                className="w-full h-full object-cover rounded-md grayscale-[20%] contrast-125" />
              
            </div>
            <span className="font-sans uppercase tracking-widest text-xs text-stone-500 dark:text-stone-500">
              Portrait · 2026
            </span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 1,
            delay: 1
          }}
          className="absolute bottom-8 left-6 md:left-12 lg:left-20 flex flex-col items-center gap-2">
          
          <span className="w-[1px] h-12 bg-stone-300 dark:bg-stone-700 overflow-hidden relative">
            <motion.span
              className="absolute top-0 left-0 w-full h-1/2 bg-stone-900 dark:bg-stone-400"
              animate={{
                y: [0, 48]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: 'linear'
              }} />
            
          </span>
          <span
            className="font-sans text-[10px] uppercase tracking-widest text-stone-400 dark:text-stone-500"
            style={{
              writingMode: 'vertical-rl'
            }}>
            
            Scroll
          </span>
        </motion.div>
      </div>
    </section>);

}