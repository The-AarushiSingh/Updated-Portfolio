import { useState } from 'react';
import IntroAnimation from './components/IntroAnimation';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechCarousel from './components/TechCarousel';
import HowIBuild from './components/HowIBuild';
import About from './components/About';
import Contact from './components/Contact';
import CursorGlow from './components/CursorGlow';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  return (
    <>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      
      <div className="relative min-h-screen bg-background">
        <CursorGlow />
        <div className="grain" />
        
        <Navigation />
        
        <main>
          <Hero />
          <Projects />
          <TechCarousel />
          <HowIBuild />
          <About />
          <Contact />
        </main>
      </div>
    </>
  );
}

export default App;