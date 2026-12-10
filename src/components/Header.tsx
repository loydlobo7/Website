import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Zap } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'About', href: '#about', icon: <Cpu size={16} /> },
    { name: 'YouTube', href: '#youtube', icon: <Zap size={16} /> },
    { name: 'Skills', href: '#skills', icon: <Cpu size={16} /> },
    { name: 'Projects', href: '#projects', icon: <Zap size={16} /> },
    { name: 'Experience', href: '#experience', icon: <Cpu size={16} /> },
    { name: 'Education', href: '#education', icon: <Zap size={16} /> },
    { name: 'Contact', href: '#contact', icon: <Cpu size={16} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-cyber-dark/90 backdrop-blur-md py-2 md:py-3 shadow-lg shadow-cyber-blue/20 border-b border-cyber-blue/30' 
          : 'bg-transparent py-3 md:py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 md:gap-3 group"
        >
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
            className="relative"
          >
            <Cpu className="text-cyber-blue group-hover:text-cyber-magenta transition-colors" size={24} />
            <div className="absolute inset-0 bg-cyber-blue/20 rounded-full blur-md group-hover:bg-cyber-magenta/20 transition-colors"></div>
          </motion.div>
          <div>
            <span className="font-orbitron text-lg md:text-xl font-bold neon-text group-hover:neon-magenta transition-all">
              BuiltByLoyd
            </span>
            <div className="text-xs font-mono text-cyber-blue/80 group-hover:text-cyber-magenta/80 transition-colors hidden sm:block">
              Software Engineer
            </div>
          </div>
        </motion.a>

        <nav className="hidden lg:block">
          <ul className="flex space-x-1">
            {navItems.map((item, index) => (
              <motion.li 
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <a 
                  href={item.href}
                  className="group flex items-center gap-2 px-3 md:px-4 py-2 font-mono text-sm text-white hover:text-cyber-blue transition-all duration-300 relative overflow-hidden rounded-md"
                >
                  <motion.div
                    className="text-cyber-blue/60 group-hover:text-cyber-blue transition-colors"
                    whileHover={{ scale: 1.2, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.icon}
                  </motion.div>
                  {item.name}
                  
                  {/* Animated underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyber-blue to-cyber-magenta transition-all duration-300 group-hover:w-full"></span>
                  
                  {/* Hover background effect */}
                  <div className="absolute inset-0 bg-cyber-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.button 
          className="lg:hidden text-white p-2 rounded-md hover:bg-cyber-blue/20 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-cyber-dark/95 backdrop-blur-lg border-t border-cyber-blue/30"
          >
            <nav className="container mx-auto px-4 py-4">
              <ul className="flex flex-col space-y-2">
                {navItems.map((item, index) => (
                  <motion.li 
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <a 
                      href={item.href}
                      className="flex items-center gap-3 font-mono text-white hover:text-cyber-blue py-3 px-4 rounded-md hover:bg-cyber-blue/10 transition-all duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <motion.div
                        className="text-cyber-blue/60"
                        whileHover={{ scale: 1.2, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        {item.icon}
                      </motion.div>
                      {item.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;