import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { motion } from 'framer-motion';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="about" ref={ref} className="section-spacing relative border-t border-purple-dark/10">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-widest text-purple-vibrant font-medium">
            About
          </span>
          <h2 className="heading-lg text-text-primary mt-1 mb-6">
            Who I <span className="text-purple-vibrant">am</span>
          </h2>
          
          <div className="space-y-5 text-text-secondary text-base md:text-lg leading-relaxed">
            <p>
              I'm a Software Engineering student who builds things because I'm genuinely curious about how they work.
            </p>
            <p>
              I don't just use technologies — I try to understand the underlying systems, trade-offs, and architecture decisions. Whether it's designing a REST API or integrating AI, I care about the <span className="text-purple-vibrant">why</span> as much as the <span className="text-purple-vibrant">how</span>.
            </p>
            <p>
              Currently, I'm deepening my understanding of backend architecture, real-time systems, and generative AI.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <span className="text-sm text-text-muted">Based in</span>
              <p className="text-text-primary font-medium">New Delhi, India</p>
            </div>
            <div>
              <span className="text-sm text-text-muted">Currently</span>
              <p className="text-text-primary font-medium">System Design · DevOps · AI Agents</p>
            </div>
            <div>
              <span className="text-sm text-text-muted">Open to</span>
              <p className="text-text-primary font-medium">Full-stack · Backend · AI roles</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;