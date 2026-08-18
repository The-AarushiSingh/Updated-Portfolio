import { useState, useEffect } from 'react';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = ['Work', 'How I Build', 'About', 'Contact'];
  const sectionIds = ['work', 'how-i-build', 'about', 'contact'];

  const scrollToSection = (index) => {
    const el = document.getElementById(sectionIds[index]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-background/70 backdrop-blur-xl border-b border-purple-dark/10' : ''
      }`}
    >
      <div className="container-custom h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-lg font-bold tracking-tight hover:text-purple-vibrant transition-colors"
        >
          <span className="text-text-primary">A</span>
          <span className="text-purple-vibrant">.</span>
          <span className="text-text-primary">S</span>
        </button>

        <div className="flex items-center gap-6">
          {sections.map((section, i) => (
            <button
              key={section}
              onClick={() => scrollToSection(i)}
              className="text-xs font-medium text-text-secondary hover:text-text-primary transition-colors hidden sm:block"
            >
              {section}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;