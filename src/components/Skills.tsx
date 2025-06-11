import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Ship as Chip, PenTool, Bluetooth, Wifi, Zap, Code, Server, Smartphone, Radio, Gauge, Shield } from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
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

  const techStack = [
    { name: 'EAGLE', icon: 'https://www.autodesk.com/content/dam/autodesk/www/products/fusion-360/fusion-360-lockup-1200x630.png' },
    { name: 'Altium Designer', icon: '/src/components/images/altium.png' },
    { name: 'Arduino', icon: 'https://cdn.worldvectorlogo.com/logos/arduino-1.svg' },
    { name: 'Raspberry Pi', icon: 'https://www.raspberrypi.com/app/uploads/2022/02/COLOUR-Raspberry-Pi-Symbol-Registered.png' },
    { name: 'STM32', icon: 'https://www.st.com/content/ccc/site/company/b005/93/70/e4/37/3b/44/ac/logo_footer_st.png/jcr:content/translations/en.logo_footer_st.png' },
    { name: 'ESP32', icon: 'https://www.espressif.com/sites/all/themes/espressif/logo-black.svg' },
    { name: 'KiCad', icon: 'https://www.kicad.org/img/kicad_logo_small.png' },
    { name: 'Verilog', icon: 'https://cdn.icon-icons.com/icons2/2107/PNG/512/file_type_verilog_icon_130092.png' },
    { name: 'VHDL', icon: 'https://cdn.icon-icons.com/icons2/2107/PNG/512/file_type_vhdl_icon_130091.png' },
    { name: 'C/C++', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg' },
    { name: 'Python', icon: 'https://www.python.org/static/community_logos/python-logo-generic.svg' },
    { name: 'MATLAB', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Matlab_Logo.png' },
    { name: 'LabVIEW', icon: 'https://www.ni.com/site/includes/header/images/NI_Logo.svg' },
    { name: 'Xilinx', icon: 'https://www.xilinx.com/content/dam/xilinx/imgs/press/media-kits/corporate/xilinx-logo.png' },
    { name: 'PSpice', icon: 'https://www.cadence.com/content/dam/cadence-www/global/en_US/images/tools/pcb-design-and-analysis/orcad-capture-pcb-flow-image.png' },
    { name: 'MQTT', icon: 'https://mqtt.org/assets/img/mqtt-logo-transp.png' },
    { name: 'TensorFlow Lite', icon: 'https://www.tensorflow.org/images/tf_logo_social.png' },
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
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {techStack.map((tech) => (
                <motion.div 
                  key={tech.name}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: '0 0 15px rgba(0, 255, 255, 0.5)'
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-cyber-dark/50 rounded-lg border border-cyber-blue/30 hover:border-cyber-blue transition-all duration-300"
                >
                  <div className="w-12 h-12 relative flex items-center justify-center">
                    <img 
                      src={tech.icon} 
                      alt={tech.name}
                      className="w-full h-full object-contain"
                      style={{ filter: 'brightness(1) contrast(1.2)' }}
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/48?text=' + tech.name[0];
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs text-center text-gray-300">{tech.name}</span>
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