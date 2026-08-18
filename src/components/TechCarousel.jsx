import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { motion } from 'framer-motion';

const TechCarousel = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  // Different categories with their tech stacks
  const categories = [
    {
      name: 'Frontend',
      direction: 'left-to-right', // → moves right
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux', 'Vite', 'Webpack'],
    },
    {
      name: 'Backend',
      direction: 'right-to-left', // ← moves left (reverse)
      items: ['Node.js', 'Express.js', 'Python', 'C++', 'Java', 'GraphQL', 'REST APIs', 'WebSockets'],
    },
    {
      name: 'Database & Storage',
      direction: 'left-to-right', // → moves right
      items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Prisma', 'Redis', 'Firebase', 'Supabase', 'AWS S3'],
    },
    {
      name: 'Infrastructure & DevOps',
      direction: 'right-to-left', // ← moves left (reverse)
      items: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Git', 'CI/CD', 'NGINX', 'Terraform'],
    },
    {
      name: 'AI & Emerging',
      direction: 'left-to-right', // → moves right
      items: ['LangChain', 'RAG', 'AI Agents', 'Vector Embeddings', 'Gemini API', 'OpenAI', 'PyTorch', 'Hugging Face'],
    },
  ];

  return (
    <section id="tech" ref={ref} className="py-20 md:py-28 relative overflow-hidden border-t border-purple-dark/10">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] bg-purple-primary/5 pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs uppercase tracking-widest text-purple-vibrant font-medium">Tech Stack</span>
          <h2 className="heading-lg text-text-primary mt-1">
            Tools I <span className="text-purple-vibrant">work with</span>
          </h2>
          <p className="body-text mt-3 max-w-xl">
            The technologies I use to build practical, scalable systems.
          </p>
        </motion.div>

        {/* Multiple carousels */}
        <div className="space-y-8">
          {categories.map((category, catIndex) => (
            <div key={category.name} className="space-y-3">
              {/* Category label */}
              <div className="flex items-center gap-3 px-2">
                <span className="text-xs font-mono text-purple-vibrant opacity-50">
                  {String(catIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-text-secondary">
                  {category.name}
                </span>
                <div className="h-px flex-1 bg-purple-dark/20" />
                <span className="text-xs text-text-muted">
                  {category.direction === 'left-to-right' ? '→' : '←'}
                </span>
              </div>

              {/* The carousel */}
              <div className="relative">
                {/* Fade edges */}
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
                
                <div className="overflow-hidden rounded-xl border border-purple-dark/10 bg-background-card/30 py-3">
                  <motion.div 
                    className="flex gap-3 px-2"
                    animate={{
                      x: category.direction === 'left-to-right' ? ['0%', '-50%'] : ['-50%', '0%'],
                    }}
                    transition={{
                      duration: 20 + (catIndex * 2), // Different speeds per category
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    {[...category.items, ...category.items].map((item, index) => (
                      <span
                        key={`${category.name}-${item}-${index}`}
                        className="flex-shrink-0 px-5 py-2.5 rounded-full bg-purple-primary/5 border border-purple-dark/20 text-text-secondary text-sm font-medium whitespace-nowrap hover:bg-purple-primary/15 hover:border-purple-primary/40 hover:text-purple-vibrant transition-all duration-300"
                      >
                        {item}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-xs text-text-muted">
            Constantly exploring and learning new tools · 5+ categories · 30+ technologies
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TechCarousel;