import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail, Github, Linkedin, Youtube, Instagram, Twitter, ExternalLink } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cyber-darker">
          <div className="absolute inset-0" style={{
            background: `
              linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px),
              linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'moveGrid 20s linear infinite'
          }}></div>
          
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyber-blue rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                opacity: 0.5
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="font-mono text-cyber-magenta mb-2">
            <span className="inline-block border border-cyber-magenta px-4 py-1 glitch-text-subtle">ELECTRONICS ENGINEER</span>
          </h2>
          
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold mt-4 mb-6 text-center">
            <div className="glitch-stack" aria-label="LOYD LOBO">
              <span className="glitch-text block" data-text="LOYD LOBO">LOYD LOBO</span>
              <span className="glitch-text block" data-text="LOYD LOBO">LOYD LOBO</span>
              <span className="glitch-text block" data-text="LOYD LOBO">LOYD LOBO</span>
            </div>
            <span className="neon-text glitch-text-subtle block mt-2">FUTURE TECH INNOVATOR</span>
          </h1>
          
          <p className="font-mono text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-300">
            Designing the <span className="neon-magenta">circuits</span> and <span className="neon-yellow">systems</span> of tomorrow's technology, today.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neon-border bg-cyber-blue/10 px-8 py-3 font-orbitron transition-all hover:bg-cyber-blue/20 flex items-center gap-2"
            >
              <Download size={20} />
              DOWNLOAD CV
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-cyber-magenta px-8 py-3 font-orbitron transition-all hover:bg-cyber-magenta/20"
              style={{ boxShadow: '0 0 5px #FF00FF, inset 0 0 5px #FF00FF' }}
            >
              VIEW PROJECTS
            </motion.a>
          </div>

          <div className="flex justify-center gap-6 mb-8">
            <motion.a
              href="mailto:contact@loydlobo.com"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-blue hover:text-cyber-blue/80 transition-colors"
              title="Email"
            >
              <Mail size={24} />
            </motion.a>
            <motion.a
              href="https://github.com/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-magenta hover:text-cyber-magenta/80 transition-colors"
              title="GitHub"
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-yellow hover:text-cyber-yellow/80 transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={24} />
            </motion.a>
            <motion.a
              href="https://youtube.com/@loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-red hover:text-cyber-red/80 transition-colors"
              title="YouTube"
            >
              <Youtube size={24} />
            </motion.a>
            <motion.a
              href="https://instagram.com/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-purple hover:text-cyber-purple/80 transition-colors"
              title="Instagram"
            >
              <Instagram size={24} />
            </motion.a>
            <motion.a
              href="https://twitter.com/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-blue hover:text-cyber-blue/80 transition-colors"
              title="Twitter"
            >
              <Twitter size={24} />
            </motion.a>
            <motion.a
              href="https://www.instructables.com/member/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-yellow hover:text-cyber-yellow/80 transition-colors"
              title="Instructables"
            >
              <ExternalLink size={24} />
            </motion.a>
            <motion.a
              href="https://hackaday.io/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-magenta hover:text-cyber-magenta/80 transition-colors"
              title="Hackaday"
            >
              <ExternalLink size={24} />
            </motion.a>
            <motion.a
              href="https://www.hackster.io/loydlobo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-purple hover:text-cyber-purple/80 transition-colors"
              title="Hackster.io"
            >
              <ExternalLink size={24} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <p className="font-mono text-sm mb-2 text-cyber-blue/80">Scroll Down</p>
        <ChevronDown className="text-cyber-blue animate-bounce" size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;