import React from 'react';
import { motion } from 'framer-motion';
export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 12
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut'
          }}
          className="mb-16 md:mb-24">
          
          <span className="font-sans uppercase tracking-widest text-xs text-stone-500 dark:text-stone-500 block mb-6">
            01 — About
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 dark:text-stone-50">
            A brief introduction.
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Bio */}
          <motion.div
            initial={{
              opacity: 0,
              y: 12
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              ease: 'easeOut',
              delay: 0.1
            }}
            className="w-full lg:w-[60%] space-y-8 font-sans text-lg md:text-xl text-stone-700 dark:text-stone-300 leading-relaxed font-light">
            
            <p>
              I'm a software engineer with a deep appreciation for design and
              architecture. I believe the best products are built when
              engineering and aesthetics are treated with equal importance,
              resulting in experiences that are both robust and intuitive.
            </p>
            <p>
              Over the past five years, I've focused on building scalable web
              platforms and integrating AI/ML models into user-facing
              applications. I enjoy the challenge of taking complex backend
              systems and surfacing them through clean, minimal interfaces.
            </p>
            <p>
              Outside of client work and open-source contributions, I spend my
              time studying typography, brewing overly complicated coffee, and
              mentoring junior developers breaking into the industry.
            </p>
          </motion.div>

          {/* Right: Meta List */}
          <motion.div
            initial={{
              opacity: 0,
              y: 12
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              ease: 'easeOut',
              delay: 0.2
            }}
            className="w-full lg:w-[40%]">
            
            <div className="flex flex-col border-t border-stone-200 dark:border-stone-800">
              {[
              {
                label: 'Focus',
                value: 'Full-stack Engineering, AI Integration'
              },
              {
                label: 'Currently',
                value: 'Senior Engineer at TechNova'
              },
              {
                label: 'Based in',
                value: 'San Francisco, CA'
              },
              {
                label: 'Open to',
                value: 'Select freelance opportunities'
              }].
              map((item, index) =>
              <div
                key={index}
                className="py-6 border-b border-stone-200 dark:border-stone-800 flex flex-col gap-2">
                
                  <span className="font-sans text-xs uppercase tracking-widest text-stone-500 dark:text-stone-500">
                    {item.label}
                  </span>
                  <span className="font-sans text-base text-stone-900 dark:text-stone-50">
                    {item.value}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}