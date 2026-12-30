import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail, Github, Linkedin, Youtube, Instagram } from 'lucide-react';
import { SiInstructables, SiHackaday, SiHackster, SiX } from 'react-icons/si';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cyber-darker">
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px),
                linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
              animation: 'moveGrid 20s linear infinite'
            }}
          ></div>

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
            <span className="inline-block border border-cyber-magenta px-3 md:px-4 py-1 glitch-text-subtle text-sm md:text-base">
              SOFTWARE ENGINEER | PYTHON | IoT &amp; SMART HOME
            </span>
          </h2>

          <h1 className="font-orbitron text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-4 mb-6 text-center">
            <div className="glitch-stack" aria-label="LOYD LOBO">
              <span className="glitch-text block" data-text="LOYD LOBO">LOYD LOBO</span>
              <span className="glitch-text block" data-text="LOYD LOBO">LOYD LOBO</span>
              <span className="glitch-text block" data-text="LOYD LOBO">LOYD LOBO</span>
            </div>
            <span className="neon-text glitch-text-subtle block mt-2 text-lg sm:text-xl md:text-2xl lg:text-3xl">FUTURE TECH INNOVATOR</span>
          </h1>

          <p className="font-mono text-sm md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 text-gray-300 px-4">
            Building <span className="neon-text">AI-powered smart homes</span> by day, and robots <span className="neon-magenta">no one asked for</span> by night.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 px-4">
            <motion.a
              href="/Loyd_Lobo_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neon-border bg-cyber-blue/10 px-6 md:px-8 py-3 font-orbitron text-sm md:text-base transition-all hover:bg-cyber-blue/20 flex items-center justify-center gap-2"
            >
              <Download size={18} />
              DOWNLOAD / VIEW CV
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-cyber-magenta px-6 md:px-8 py-3 font-orbitron text-sm md:text-base transition-all hover:bg-cyber-magenta/20"
              style={{ boxShadow: '0 0 5px #FF00FF, inset 0 0 5px #FF00FF' }}
            >
              VIEW PROJECTS
            </motion.a>
          </div>

          <div className="flex justify-center gap-3 md:gap-6 mb-8 flex-wrap px-4">
            <motion.a
              href="https://mail.google.com/mail/?view=cm&to=lloydlobo7@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-blue hover:text-cyber-blue/80 transition-colors"
              title="Email"
            >
              <Mail size={20} />
            </motion.a>
            <motion.a
              href="https://github.com/loydlobo7"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-magenta hover:text-cyber-magenta/80 transition-colors"
              title="GitHub"
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/loydlobo/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-yellow hover:text-cyber-yellow/80 transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="https://www.youtube.com/@BuiltByLoyd"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-red hover:text-cyber-red/80 transition-colors"
              title="YouTube"
            >
              <Youtube size={20} />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/loyd.lobo?utm_source=qr&igsh=MW5xbHJsc3kzM2wwZg=="
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-purple hover:text-cyber-purple/80 transition-colors"
              title="Instagram"
            >
              <Instagram size={20} />
            </motion.a>
            <motion.a
              href="https://x.com/Loydlobo18?t=uyKC0T5SzeL7xC7Cn86F4A&s=0"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-blue hover:text-cyber-blue/80 transition-colors"
              title="X (Twitter)"
            >
              <SiX size={20} />
            </motion.a>
            <motion.a
              href="https://www.instructables.com/member/Dynamic+Innovator/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-yellow hover:text-cyber-yellow/80 transition-colors"
              title="Instructables"
            >
              <SiInstructables size={22} />
            </motion.a>
            <motion.a
              href="https://hackaday.io/DynamicInnovator7"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-magenta hover:text-cyber-magenta/80 transition-colors"
              title="Hackaday"
            >
              <SiHackaday size={20} />
            </motion.a>
            <motion.a
              href="https://www.hackster.io/BuiltByLoyd"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-cyber-purple hover:text-cyber-purple/80 transition-colors"
              title="Hackster.io"
            >
              <SiHackster size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <p className="font-mono text-xs md:text-sm mb-2 text-cyber-blue/80">Scroll Down</p>
        <ChevronDown className="text-cyber-blue animate-bounce" size={20} />
      </motion.div>
    </section>
  );
};

export default Hero;
