import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import loydImage from './images/loydytedited.webp'; // Adjust the path if needed

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={sectionRef} className="py-12 md:py-20 relative overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-circuit-pattern bg-cover bg-center opacity-10 z-0"
        style={{ y }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-orbitron text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center">
            <span className="neon-text glitch-text" data-text="MY">MY</span>
            <span className="neon-magenta glitch-text" data-text=" STORY"> STORY</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute inset-0 bg-cyber-blue/30 blur-md group-hover:bg-cyber-blue/50 transition-all duration-500"></div>
              <img 
                src={loydImage}
                alt="Loyd Lobo" 
                className="relative w-full h-64 md:h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-transparent to-transparent"></div>
            </div>
            
            <div className="holo-panel relative order-1 lg:order-2">
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-cyber-blue opacity-80"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyber-blue opacity-80"></div>
              
              <p className="font-mono text-sm md:text-lg mb-4 md:mb-6 leading-relaxed glitch-text-subtle">
                I'm a <span className="neon-text">software engineer</span> focused on IoT and smart home systems, with a background in electronics engineering. Until December 2026 I built smart home software and device firmware at CASABOT in Dubai. My journey began with dismantling old devices to understand their inner workings, which evolved into designing systems that merge hardware, software and AI.
              </p>
              
              <p className="font-mono text-sm md:text-lg mb-4 md:mb-6 leading-relaxed glitch-text-subtle">
                I work across <span className="neon-yellow">Python</span>, <span className="neon-purple">IoT and smart home (Zigbee, Matter, ESPHome)</span>, embedded firmware, OTA updates and <span className="neon-magenta">LLM integration</span>, and I contribute to <span className="neon-text">open source</span>. I bring ideas to life through careful engineering and creative problem-solving.
              </p>
              
              <p className="font-mono text-sm md:text-lg leading-relaxed glitch-text-subtle">
                My mission is to develop technology that enhances human capabilities and creates more sustainable futures.
              </p>
              
              <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-4">
                <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded px-3 md:px-4 py-2">
                  <span className="block text-xs md:text-sm text-cyber-blue/80">Location</span>
                  <span className="font-mono text-sm md:text-base">Mangalore, India</span>
                </div>
                
                <div className="bg-cyber-magenta/10 border border-cyber-magenta/30 rounded px-3 md:px-4 py-2">
                  <span className="block text-xs md:text-sm text-cyber-magenta/80">Experience</span>
                  <span className="font-mono text-sm md:text-base">1.5+ Years</span>
                </div>
              </div>
              
              <div className="mt-4 bg-cyber-yellow/10 border border-cyber-yellow/30 rounded px-3 md:px-4 py-2">
                <span className="block text-xs md:text-sm text-cyber-yellow/80">Focus Areas</span>
                <span className="font-mono text-sm md:text-base">IoT & Smart Home, Embedded Systems, Python, Automation, LLM Integration, Computer Vision</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;