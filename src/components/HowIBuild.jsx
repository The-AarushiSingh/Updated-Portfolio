import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { motion } from 'framer-motion';

const HowIBuild = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const principles = [
    'Understand the problem before writing code',
    'Design for scalability from day one',
    'Build systems that are easy to reason about',
    'Test the critical paths',
    'Document decisions, not just code',
  ];

  return (
    <section id="how-i-build" ref={ref} className="section-spacing relative border-t border-purple-dark/10">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <span className="text-xs uppercase tracking-widest text-purple-vibrant font-medium">
            Philosophy
          </span>
          <h2 className="heading-lg text-text-primary mt-1 mb-6">
            How I <span className="text-purple-vibrant">build</span>
          </h2>
          
          <div className="space-y-4">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-purple-primary/5 transition-colors duration-300"
              >
                <span className="text-purple-vibrant text-sm font-mono mt-0.5">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-text-secondary text-base leading-relaxed">
                  {principle}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 p-6 rounded-xl bg-purple-primary/5 border border-purple-primary/10">
            <p className="text-sm text-text-secondary italic">
              "Build it. Break it. Understand it. Build it better."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowIBuild;