import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>(
    'idle'
  );
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-stone-50 dark:bg-[#0a0a0a]">
      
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
            04 — Contact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 dark:text-stone-50">
            Let's talk.
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Info */}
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
            className="w-full lg:w-[50%] flex flex-col items-start">
            
            <p className="text-lg font-sans text-stone-600 dark:text-stone-400 mb-12 max-w-md">
              I'm currently open for new opportunities and collaborations. Feel
              free to reach out if you're looking for a developer, have a
              question, or just want to connect.
            </p>

            <a
              href="mailto:hello@alexchen.dev"
              className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-50 mb-16 hover:underline decoration-1 underline-offset-8 transition-all">
              
              hello@alexchen.dev →
            </a>

            <div className="flex flex-col gap-4">
              {['GitHub', 'LinkedIn', 'Twitter', 'Read.cv'].map((social) =>
              <a
                key={social}
                href="#"
                className="font-sans text-sm tracking-wide text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 hover:underline decoration-1 underline-offset-4 transition-all w-fit">
                
                  {social}
                </a>
              )}
            </div>
          </motion.div>

          {/* Right: Form */}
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
            className="w-full lg:w-[50%]">
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              <div className="flex flex-col gap-2 relative group">
                <label
                  htmlFor="name"
                  className="font-sans text-xs uppercase tracking-widest text-stone-500 dark:text-stone-500">
                  
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-2 text-stone-900 dark:text-stone-50 font-sans focus:outline-none focus:border-stone-900 dark:focus:border-stone-50 transition-colors rounded-none" />
                
              </div>

              <div className="flex flex-col gap-2 relative group">
                <label
                  htmlFor="email"
                  className="font-sans text-xs uppercase tracking-widest text-stone-500 dark:text-stone-500">
                  
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-2 text-stone-900 dark:text-stone-50 font-sans focus:outline-none focus:border-stone-900 dark:focus:border-stone-50 transition-colors rounded-none" />
                
              </div>

              <div className="flex flex-col gap-2 relative group">
                <label
                  htmlFor="message"
                  className="font-sans text-xs uppercase tracking-widest text-stone-500 dark:text-stone-500">
                  
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-stone-300 dark:border-stone-700 py-2 text-stone-900 dark:text-stone-50 font-sans focus:outline-none focus:border-stone-900 dark:focus:border-stone-50 transition-colors resize-none rounded-none" />
                
              </div>

              <button
                type="submit"
                disabled={formState !== 'idle'}
                className="w-fit px-8 py-4 bg-stone-900 text-stone-50 dark:bg-stone-50 dark:text-stone-900 font-sans text-sm tracking-wide transition-colors hover:bg-stone-800 dark:hover:bg-stone-200 disabled:opacity-70 disabled:cursor-not-allowed mt-4">
                
                {formState === 'idle' && 'Send Message'}
                {formState === 'submitting' && 'Sending...'}
                {formState === 'success' && 'Message Sent'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>);

}