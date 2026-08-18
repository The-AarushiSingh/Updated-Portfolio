import { motion } from 'framer-motion';
import { GitBranch, Globe, Mail, FileText, ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center section-spacing pt-20 relative">
      {/* Ambient purple glow */}
      <div className="absolute top-1/3 -left-20 w-[500px] h-[500px] rounded-full blur-[150px] bg-purple-primary/5 pointer-events-none" />
      <div className="absolute bottom-1/3 -right-20 w-[400px] h-[400px] rounded-full blur-[120px] bg-purple-primary/5 pointer-events-none" />
      
      <div className="container-custom w-full relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* Small greeting */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-medium text-purple-vibrant uppercase tracking-wider mb-4"
          >
            Hello, I'm
          </motion.p>

          {/* Big name — like Ankit Roy style */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="heading-xl mb-4"
          >
            <span className="text-text-primary">Aarushi</span>
            <br />
            <span className="text-purple-vibrant">Singh</span>
          </motion.h1>

          {/* Position line */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl lg:text-3xl font-light text-text-secondary mb-5"
          >
            Software Engineer — building practical systems across the stack.
          </motion.p>

          {/* Description — concise, confident */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="body-text max-w-2xl"
          >
            I build things that work, understand how they work, and care deeply about 
            the craft of engineering. Currently exploring backend architecture, 
            real-time systems, and AI applications.
          </motion.p>

          {/* Resume CTA — like Ankit Roy's style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex items-center gap-6 flex-wrap"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-purple-primary text-white font-medium hover:bg-purple-vibrant transition-all duration-300 hover-lift shadow-lg shadow-purple-primary/20"
            >
              See my work <ArrowDown size={18} />
            </a>
            
            <a
              href="#"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm font-medium border-b border-purple-primary/0 hover:border-purple-primary/50 pb-0.5"
            >
              Resume ↓
            </a>
          </motion.div>

          {/* Social links — clean and minimal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 flex items-center gap-4"
          >
            <span className="text-xs text-text-muted uppercase tracking-wider mr-2">Connect</span>
            <div className="h-px w-8 bg-purple-dark/30" />
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/theaarushisingh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
                aria-label="GitHub"
              >
                <GitBranch size={18} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
              </a>
              <a
                href="https://linkedin.com/in/aarushisingh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
                aria-label="LinkedIn"
              >
                <Globe size={18} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
              </a>
              <a
                href="mailto:theaarushisingh@gmail.com"
                className="p-2 rounded-full hover:bg-purple-primary/10 transition-colors duration-300 group"
                aria-label="Email"
              >
                <Mail size={18} className="text-text-secondary group-hover:text-purple-vibrant transition-colors" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;