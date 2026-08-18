import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

const IntroAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const timer1 = setTimeout(() => setPhase(1), 100);
    const timer2 = setTimeout(() => setPhase(2), 500);
    const timer3 = setTimeout(() => setPhase(3), 900);
    const timer4 = setTimeout(onComplete, 1600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="text-6xl md:text-8xl font-bold tracking-tight flex items-center gap-3 md:gap-5">
        <span 
          className="text-text-primary"
          style={{ 
            opacity: phase >= 1 ? 1 : 0,
            transition: 'opacity 0.5s ease'
          }}
        >
          A
        </span>
        <span 
          className="text-purple-vibrant"
          style={{ 
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? 'scale(1)' : 'scale(0)',
            transition: 'all 0.3s ease'
          }}
        >
          ·
        </span>
        <span 
          className="text-text-primary"
          style={{ 
            opacity: phase >= 2 ? 1 : 0,
            transition: 'opacity 0.5s ease'
          }}
        >
          S
        </span>
      </div>
    </motion.div>
  );
};

export default IntroAnimation;