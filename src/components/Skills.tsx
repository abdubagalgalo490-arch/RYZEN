import React from 'react';
import { motion } from 'framer-motion';
const capabilities = [
{
  category: 'Engineering',
  items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion']
},
{
  category: 'Languages',
  items: ['TypeScript', 'Python', 'Go', 'SQL', 'Rust']
},
{
  category: 'AI & Data',
  items: ['PyTorch', 'LangChain', 'OpenAI API', 'PostgreSQL', 'Redis']
},
{
  category: 'Infrastructure',
  items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions']
}];

export function Skills() {
  return (
    <section id="capabilities" className="py-24 md:py-32">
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
            03 — Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 dark:text-stone-50">
            Tools of the trade.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {capabilities.map((group, groupIdx) =>
          <motion.div
            key={group.category}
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
              delay: groupIdx * 0.1
            }}
            className="flex flex-col">
            
              <h3 className="font-serif italic text-xl text-stone-900 dark:text-stone-50 mb-8">
                {group.category}
              </h3>
              <div className="flex flex-col">
                {group.items.map((item, itemIdx) =>
              <div
                key={itemIdx}
                className="group border-t border-stone-200 dark:border-stone-800 py-4 px-2 transition-colors duration-200 hover:bg-stone-50 dark:hover:bg-stone-900 cursor-default">
                
                    <span className="font-sans text-base text-stone-600 dark:text-stone-400 group-hover:text-stone-900 dark:group-hover:text-stone-50 transition-colors duration-200">
                      {item}
                    </span>
                  </div>
              )}
                {/* Bottom border for the last item */}
                <div className="border-t border-stone-200 dark:border-stone-800"></div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}