import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillGroups = [
    {
      label: 'Languages',
      items: ['C++', 'C', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
    },
    {
      label: 'Application',
      items: ['React', 'Next.js', 'Node.js', 'Express.js'],
    },
    {
      label: 'Data',
      items: ['PostgreSQL', 'MongoDB', 'Prisma'],
    },
    {
      label: 'AI',
      items: ['RAG', 'LangChain', 'AI Agents', 'Vector Embeddings', 'Gemini API'],
    },
    {
      label: 'Infrastructure',
      items: ['Docker', 'Git', 'CI/CD', 'Linux'],
    },
  ];

  return (
    <section id="skills" ref={ref} className="section-spacing relative bg-background-light/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-mono text-purple-primary">04</span>
            <span className="text-xs uppercase tracking-widest text-text-muted font-medium">Toolkit</span>
          </div>
          <h2 className="heading-md text-text-primary mb-8">Technologies I work with</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="p-6 rounded-xl bg-background-card/50 border border-purple-dark/20 hover:border-purple-primary/20 transition-all duration-300"
              >
                <h4 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm text-text-primary bg-purple-dark/10 px-3 py-1 rounded-full border border-purple-dark/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;