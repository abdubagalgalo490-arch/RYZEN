import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
const projects = [
{
  title: 'Nexus AI Dashboard',
  description:
  'A comprehensive analytics dashboard powered by machine learning for real-time data visualization and predictive modeling. Designed to handle millions of data points with sub-second latency.',
  image:
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  tech: 'React · TypeScript · Python · TensorFlow',
  liveUrl: '#',
  githubUrl: '#'
},
{
  title: 'Quantum Infrastructure',
  description:
  'Scalable microservices architecture deployment tool with automated CI/CD pipelines and Kubernetes orchestration. Reduces deployment times by 40% for enterprise teams.',
  image:
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
  tech: 'Go · Docker · Kubernetes · AWS',
  liveUrl: '#',
  githubUrl: '#'
},
{
  title: 'Aura Design System',
  description:
  'A premium, accessible component library built for modern web applications. Features a comprehensive set of tokens, built-in dark mode, and fluid typography scaling.',
  image:
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
  tech: 'React · Tailwind CSS · Framer Motion',
  liveUrl: '#',
  githubUrl: '#'
},
{
  title: 'Neural Processor',
  description:
  'An API service that provides sentiment analysis, entity extraction, and text summarization using advanced NLP models. Built for high-throughput enterprise applications.',
  image:
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop',
  tech: 'Python · FastAPI · PyTorch · Redis',
  liveUrl: '#',
  githubUrl: '#'
}];

export function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 bg-stone-50 dark:bg-[#0a0a0a]">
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
          className="mb-20 md:mb-32">
          
          <span className="font-sans uppercase tracking-widest text-xs text-stone-500 dark:text-stone-500 block mb-6">
            02 — Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 dark:text-stone-50 mb-4">
            Things I've built.
          </h2>
          <p className="text-stone-600 dark:text-stone-400 font-sans max-w-xl">
            A curated selection of projects spanning frontend interfaces,
            complex backend systems, and AI integrations.
          </p>
        </motion.div>

        <div className="flex flex-col gap-32 md:gap-48">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const num = String(index + 1).padStart(2, '0');
            return (
              <motion.div
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 24
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true,
                  margin: '-100px'
                }}
                transition={{
                  duration: 0.8,
                  ease: 'easeOut'
                }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center`}>
                
                {/* Image Side */}
                <div className="w-full md:w-[55%] overflow-hidden rounded-md group">
                  <div className="relative aspect-[4/3] md:aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
                    
                  </div>
                </div>

                {/* Text Side */}
                <div className="w-full md:w-[45%] flex flex-col items-start">
                  <span className="font-serif text-2xl text-stone-400 dark:text-stone-600 mb-6">
                    {num}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif text-stone-900 dark:text-stone-50 mb-6">
                    {project.title}
                  </h3>
                  <p className="text-stone-600 dark:text-stone-400 font-sans leading-relaxed mb-8">
                    {project.description}
                  </p>
                  <span className="font-sans uppercase tracking-widest text-xs text-stone-500 dark:text-stone-500 mb-10 block">
                    {project.tech}
                  </span>

                  <div className="flex items-center gap-8">
                    <a
                      href={project.liveUrl}
                      className="group flex items-center gap-2 font-sans text-sm text-stone-900 dark:text-stone-50 hover:text-stone-600 dark:hover:text-stone-300 transition-colors">
                      
                      View project
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform" />
                      
                    </a>
                    <a
                      href={project.githubUrl}
                      className="group flex items-center gap-2 font-sans text-sm text-stone-900 dark:text-stone-50 hover:text-stone-600 dark:hover:text-stone-300 transition-colors">
                      
                      Source
                      <ArrowUpRight
                        size={16}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      
                    </a>
                  </div>
                </div>
              </motion.div>);

          })}
        </div>
      </div>
    </section>);

}