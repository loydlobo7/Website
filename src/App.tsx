import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import YouTubeChannel from './components/YouTubeChannel';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Volunteer from './components/Volunteer';
import Contact from './components/Contact';
import Loading from './components/Loading';
import CyberCursor from './components/CyberCursor';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-cyber-darker relative overflow-hidden scan-lines">
      <CyberCursor />
      
      <div className="fixed inset-0 bg-cyber-grid bg-cyber-grid-size opacity-20 pointer-events-none"></div>
      
      <Header />
      
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-0"
      >
        <Hero />
        <About />
        <YouTubeChannel />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Volunteer />
        <Contact />
      </motion.main>
      
      <footer className="border-t border-cyber-blue/20 py-6 text-center text-sm text-cyber-blue/60">
        <p>© 2025 | Designed & Developed By Loyd Lobo (@BuiltByLoyd)</p>
      </footer>
    </div>
  );
}

export default App;