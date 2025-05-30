import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={sectionRef} className="py-20 relative overflow-hidden">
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
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="neon-text glitch-text" data-text="MY">MY</span>
            <span className="neon-magenta glitch-text" data-text=" STORY"> STORY</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-cyber-blue/30 blur-md group-hover:bg-cyber-blue/50 transition-all duration-500"></div>
              <img 
                src="/src/components/images/loydytedited.jpg"
                alt="Loyd Lobo" 
                className="relative w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-transparent to-transparent"></div>
            </div>
            
            <div className="holo-panel relative">
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-cyber-blue opacity-80"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyber-blue opacity-80"></div>
              
              <p className="font-mono text-lg mb-6 leading-relaxed glitch-text-subtle">
                I'm an <span className="neon-text">electronics engineer</span> with a passion for pushing the boundaries of technology. My journey began with dismantling old devices to understand their inner workings, which evolved into designing complex systems that merge hardware and software.
              </p>
              
              <p className="font-mono text-lg mb-6 leading-relaxed glitch-text-subtle">
                Specializing in <span className="neon-yellow">embedded systems</span>, <span className="neon-magenta">circuit design</span>, and <span className="neon-purple">IoT solutions</span>, I bring innovative ideas to life through meticulous engineering and creative problem-solving.
              </p>
              
              <p className="font-mono text-lg leading-relaxed glitch-text-subtle">
                My mission is to develop technology that enhances human capabilities and creates more sustainable futures.
              </p>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-cyber-blue/10 border border-cyber-blue/30 rounded px-4 py-2">
                  <span className="block text-sm text-cyber-blue/80">Location</span>
                  <span className="font-mono">Mangalore, India</span>
                </div>
                
                <div className="bg-cyber-magenta/10 border border-cyber-magenta/30 rounded px-4 py-2">
                  <span className="block text-sm text-cyber-magenta/80">Experience</span>
                  <span className="font-mono">2+ Years</span>
                </div>
                
                <div className="bg-cyber-yellow/10 border border-cyber-yellow/30 rounded px-4 py-2">
                  <span className="block text-sm text-cyber-yellow/80">Focus Areas</span>
                  <span className="font-mono">Embedded Systems, AI & Robotics, Computer Vision, IoT</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;