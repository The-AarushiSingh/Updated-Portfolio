import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const projects = [
    {
      id: '01',
      title: 'BeatCode',
      description: 'A full-stack coding platform with secure authentication, multi-language code execution, and personalized progress tracking.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'WebSockets'],
      github: 'https://github.com/theaarushisingh/beatcode',
      live: 'https://beatcode.dev',
      status: 'Active',
      year: '2024',
    },
    {
      id: '02',
      title: 'Nature & Nurture',
      description: 'AI-powered plant discovery platform featuring intelligent search, image-based identification, and personalized recommendations.',
      tags: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
      github: 'https://github.com/theaarushisingh/nature-nurture',
      live: 'https://naturenurture.app',
      status: 'Production',
      year: '2024',
    },
    {
      id: '03',
      title: 'Collance',
      description: 'A freelancing platform built for Smart India Hackathon 2024, connecting freelancers with clients through streamlined project management.',
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'WebSockets'],
      github: 'https://github.com/theaarushisingh/collance',
      live: 'https://collance.in',
      status: 'Prototype',
      year: '2024',
    },
  ];

  return (
    <section id="work" ref={ref} className="section-spacing relative border-t border-purple-dark/10">
      <div className="container-custom">
        {/* Section header — like Ankit Roy style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-purple-vibrant font-medium">
            Featured Work
          </span>
          <h2 className="heading-lg text-text-primary mt-1">
            Selected <span className="text-purple-vibrant">Projects</span>
          </h2>
        </motion.div>

        {/* Projects list — clean, minimal */}
        <div className="space-y-12 md:space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group border-b border-purple-dark/10 pb-12 md:pb-16 last:border-0 last:pb-0"
            >
              <div className="grid md:grid-cols-12 gap-6 md:gap-8">
                {/* Project number */}
                <div className="md:col-span-1">
                  <span className="text-sm font-mono text-purple-vibrant opacity-40">
                    {project.id}
                  </span>
                </div>

                {/* Project content */}
                <div className="md:col-span-7">
                  <h3 className="heading-md text-text-primary group-hover:text-purple-vibrant transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="body-text mt-3 max-w-2xl">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-purple-dark/10 border border-purple-dark/20 text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project metadata */}
                <div className="md:col-span-4 md:text-right">
                  <div className="flex md:flex-col items-start gap-4 md:gap-2">
                    <span className="text-xs text-text-muted uppercase tracking-wider">
                      {project.status}
                    </span>
                    <span className="text-xs text-text-muted">
                      {project.year}
                    </span>
                    <div className="flex items-center gap-4 mt-2 md:mt-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                      >
                        <GitBranch size={14} />
                        Code
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-purple-vibrant hover:text-purple-light transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;