import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { motion } from 'framer-motion';
import { GitBranch, Globe, Mail, FileText } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="contact" ref={ref} className="section-spacing relative border-t border-purple-dark/10">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-widest text-purple-vibrant font-medium">
            Contact
          </span>
          <h2 className="heading-lg text-text-primary mt-1 mb-4">
            Let's build <span className="text-purple-vibrant">something</span>
          </h2>
          <p className="body-text max-w-2xl">
            I'm always open to interesting conversations, collaborations, or opportunities to build something meaningful.
          </p>

          <div className="mt-8 flex items-center gap-6">
            <a
              href="https://github.com/theaarushisingh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
              aria-label="GitHub"
            >
              <GitBranch size={22} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
            </a>
            <a
              href="https://linkedin.com/in/aarushisingh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
              aria-label="LinkedIn"
            >
              <Globe size={22} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
            </a>
            <a
              href="mailto:theaarushisingh@gmail.com"
              className="p-3 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
              aria-label="Email"
            >
              <Mail size={22} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
            </a>
            <a
              href="#"
              className="p-3 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
              aria-label="Resume"
            >
              <FileText size={22} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
            </a>
          </div>

          <p className="text-sm text-text-muted mt-8">
            Based in New Delhi, India · Open to remote and relocation
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;