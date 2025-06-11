import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Ship as Chip, PenTool, Bluetooth, Wifi, Zap, Code, Server, Smartphone, Radio, Gauge, Shield } from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface TechCategory {
  title: string;
  color: string;
  items: string[];
}

const Skills: React.FC = () => {
  const skillsList: Skill[] = [
    { name: 'Circuit Design', icon: <Cpu size={24} />, color: 'cyber-blue' },
    { name: 'PCB Layout', icon: <PenTool size={24} />, color: 'cyber-magenta' },
    { name: 'Embedded Systems', icon: <Chip size={24} />, color: 'cyber-yellow' },
    { name: 'Bluetooth/BLE', icon: <Bluetooth size={24} />, color: 'cyber-purple' },
    { name: 'RF Engineering', icon: <Radio size={24} />, color: 'cyber-blue' },
    { name: 'Power Electronics', icon: <Zap size={24} />, color: 'cyber-green' },
    { name: 'IoT Development', icon: <Wifi size={24} />, color: 'cyber-yellow' },
    { name: 'Firmware Development', icon: <Code size={24} />, color: 'cyber-magenta' },
    { name: 'FPGA Design', icon: <Server size={24} />, color: 'cyber-purple' },
    { name: 'Mobile App Integration', icon: <Smartphone size={24} />, color: 'cyber-yellow' },
    { name: 'Signal Processing', icon: <Gauge size={24} />, color: 'cyber-blue' },
    { name: 'Hardware Security', icon: <Shield size={24} />, color: 'cyber-red' },
  ];

  const techCategories: TechCategory[] = [
    {
      title: 'Hardware Designing Tools',
      color: 'cyber-blue',
      items: ['Altium Designer', 'KiCad', 'Cadence Virtuoso']
    },
    {
      title: 'Platforms & Microcontrollers',
      color: 'cyber-magenta',
      items: ['STM32', 'Arduino', 'Raspberry Pi', 'ESP32', 'NodeMCU', 'IoT & Embedded Systems']
    },
    {
      title: 'Simulation Tools',
      color: 'cyber-yellow',
      items: ['LTSpice', 'Multisim', 'Gazebo', 'RViz']
    },
    {
      title: 'Software',
      color: 'cyber-purple',
      items: ['ROS2', 'Python', 'Embedded C/C++', 'Linux', 'Computer Vision', 'Machine Learning', 'MS Excel', 'FIGMA']
    },
    {
      title: 'Development Tools',
      color: 'cyber-green',
      items: ['STM32CubeIDE', 'PlatformIO', 'Arduino IDE', 'Thonny']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-cyber-darker relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute h-[1px] w-full bg-cyber-blue transform -rotate-45"
            style={{ 
              top: `${i * 5}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text glitch-text" data-text="TECH">TECH</span>
            <span className="neon-magenta glitch-text" data-text=" SKILLS"> SKILLS</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto glitch-text-subtle">
            Hardware and software capabilities crafted through years of engineering experience
          </p>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {skillsList.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: `0 0 20px ${skill.color === 'cyber-blue' ? '#00FFFF' : '#FF00FF'}` 
                }}
                className="holo-panel p-6 backdrop-blur-lg transition-all duration-300 cursor-pointer"
              >
                <div className={`flex items-center gap-3 text-${skill.color}`}>
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    {skill.icon}
                  </motion.div>
                  <h3 className="font-mono text-sm">{skill.name}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <h3 className="font-orbitron text-xl mb-8 neon-yellow glitch-text" data-text="TECHNOLOGIES & TOOLS">
              TECHNOLOGIES & TOOLS
            </h3>
            
            <div className="space-y-8">
              {techCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                  className="holo-panel"
                >
                  <h4 className={`font-orbitron text-lg font-bold mb-4 text-${category.color} text-left`}>
                    {category.title}
                  </h4>
                  
                  <div className="flex flex-wrap gap-3">
                    {category.items.map((item, itemIndex) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: `0 0 10px ${
                            category.color === 'cyber-blue' ? '#00FFFF' :
                            category.color === 'cyber-magenta' ? '#FF00FF' :
                            category.color === 'cyber-yellow' ? '#FFD300' :
                            category.color === 'cyber-purple' ? '#9900FF' :
                            '#00FF66'
                          }`
                        }}
                        className={`px-4 py-2 bg-${category.color}/10 border border-${category.color}/30 rounded-md font-mono text-sm text-${category.color} hover:bg-${category.color}/20 transition-all duration-300 cursor-pointer`}
                      >
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;