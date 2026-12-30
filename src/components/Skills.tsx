import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, PenTool, Bluetooth, Wifi, Zap, Code, Server, Smartphone, Radio, Gauge, Shield, Wrench, Monitor, Microwave as Microchip, CircuitBoard, Layers, Terminal, Gamepad2, Database, FileCode, Settings, Cog, HardDrive, Activity, Brain, Eye, BarChart3 } from 'lucide-react';
import { 
  SiAltiumdesigner, 
  SiArduino, 
  SiRaspberrypi, 
  SiEspressif, 
  SiPython, 
  SiCplusplus, 
  SiLinux, 
  SiRos, 
  SiFigma,
  SiStmicroelectronics,
  SiPlatformio,
  SiClaude,
  SiHomeassistant,
  SiDocker,
  SiAmazonwebservices,
  SiGithubactions,
  SiPytest,
  SiMqtt,
  SiZigbee,
  SiNodered,
  SiEsphome,
  SiFirebase,
  SiCloudflare
} from 'react-icons/si';
import { 
  FaMicrochip, 
  FaWifi, 
  FaBluetooth, 
  FaCode, 
  FaEye, 
  FaChartBar 
} from 'react-icons/fa';
import { 
  TbCircuitResistor, 
  TbCircuitCapacitor, 
  TbCircuitInductor 
} from 'react-icons/tb';

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface TechItem {
  name: string;
  icon: React.ReactNode;
  color: string;
}

interface TechCategory {
  title: string;
  color: string;
  items: TechItem[];
}

const Skills: React.FC = () => {
  const skillsList: Skill[] = [
    { name: 'Python (asyncio, pandas, NumPy)', icon: <FaCode size={24} />, color: 'cyber-blue' },
    { name: 'LLM Integration (Claude API, MCP)', icon: <Brain size={24} />, color: 'cyber-magenta' },
    { name: 'Prompt Engineering & LLM Evaluation', icon: <Brain size={24} />, color: 'cyber-purple' },
    { name: 'Home Assistant Development', icon: <Server size={24} />, color: 'cyber-yellow' },
    { name: 'Networking (TCP/IP, DNS, DHCP, MQTT)', icon: <Wifi size={24} />, color: 'cyber-green' },
    { name: 'REST & WebSocket APIs, Webhooks', icon: <Terminal size={24} />, color: 'cyber-blue' },
    { name: 'Docker & GitHub Actions CI/CD', icon: <Layers size={24} />, color: 'cyber-magenta' },
    { name: 'AWS S3 & CloudFront (OTA Updates)', icon: <Database size={24} />, color: 'cyber-yellow' },
    { name: 'pytest & Test Automation', icon: <Settings size={24} />, color: 'cyber-purple' },
    { name: 'Embedded C/C++', icon: <TbCircuitResistor size={24} />, color: 'cyber-blue' },
    { name: 'PCB Design', icon: <PenTool size={24} />, color: 'cyber-magenta' },
    { name: 'STM32 / ESP32 / NodeMCU / Arduino Firmware Development', icon: <FaMicrochip size={24} />, color: 'cyber-yellow' },
    { name: 'Raspberry Pi Development', icon: <FaMicrochip size={24} />, color: 'cyber-yellow' },
    { name: 'UART, SPI, I2C Communication Protocols', icon: <FaBluetooth size={24} />, color: 'cyber-purple' },
    { name: 'Real-Time Operating Systems (RTOS)', icon: <Radio size={24} />, color: 'cyber-blue' },
    { name: 'Motor Control & PID Tuning', icon: <Zap size={24} />, color: 'cyber-green' },
    { name: 'ROS2 (Robot Operating System)', icon: <FaWifi size={24} />, color: 'cyber-yellow' },
    { name: 'IoT System Design & Prototyping', icon: <Server size={24} />, color: 'cyber-purple' },
    { name: 'LoRa Communication Protocols', icon: <Smartphone size={24} />, color: 'cyber-yellow' },
    { name: 'Git / GitHub (Version Control)', icon: <Gauge size={24} />, color: 'cyber-blue' },
    { name: 'Linux (Basic CLI and Dev Tools)', icon: <Shield size={24} />, color: 'cyber-red' },
    { name: 'Computer Vision Automation', icon: <Shield size={24} />, color: 'cyber-red' },
    { name: 'NVIDIA Isaac Sim (Robotics simulation with Omniverse)', icon: <Zap size={24} />, color: 'cyber-green' },
    { name: 'Film Making & Editing', icon: <Smartphone size={24} />, color: 'cyber-yellow' },
  ];

  const techCategories: TechCategory[] = [
    {
      title: 'IoT, Cloud & Smart Home',
      color: 'cyber-green',
      items: [
        { name: 'Claude API', icon: <SiClaude size={32} />, color: 'cyber-magenta' },
        { name: 'Home Assistant', icon: <SiHomeassistant size={32} />, color: 'cyber-blue' },
        { name: 'ESPHome', icon: <SiEsphome size={32} />, color: 'cyber-yellow' },
        { name: 'Docker', icon: <SiDocker size={32} />, color: 'cyber-blue' },
        { name: 'AWS', icon: <SiAmazonwebservices size={32} />, color: 'cyber-yellow' },
        { name: 'GitHub Actions', icon: <SiGithubactions size={32} />, color: 'cyber-purple' },
        { name: 'pytest', icon: <SiPytest size={32} />, color: 'cyber-green' },
        { name: 'MQTT', icon: <SiMqtt size={32} />, color: 'cyber-magenta' },
        { name: 'Zigbee', icon: <SiZigbee size={32} />, color: 'cyber-red' },
        { name: 'Node-RED', icon: <SiNodered size={32} />, color: 'cyber-red' },
        { name: 'Firebase', icon: <SiFirebase size={32} />, color: 'cyber-red' },
        { name: 'Cloudflare', icon: <SiCloudflare size={32} />, color: 'cyber-yellow' }
      ]
    },
    {
      title: 'Hardware Designing Tools',
      color: 'cyber-blue',
      items: [
        { name: 'Altium Designer', icon: <SiAltiumdesigner size={32} />, color: 'cyber-blue' },
        { name: 'KiCad', icon: <TbCircuitCapacitor size={32} />, color: 'cyber-magenta' },
        { name: 'Cadence Virtuoso', icon: <TbCircuitInductor size={32} />, color: 'cyber-purple' }
      ]
    },
    {
      title: 'Platforms & Microcontrollers',
      color: 'cyber-magenta',
      items: [
        { name: 'STM32', icon: <SiStmicroelectronics size={32} />, color: 'cyber-blue' },
        { name: 'Arduino', icon: <SiArduino size={32} />, color: 'cyber-green' },
        { name: 'Raspberry Pi', icon: <SiRaspberrypi size={32} />, color: 'cyber-red' },
        { name: 'ESP32', icon: <SiEspressif size={32} />, color: 'cyber-yellow' },
        { name: 'NodeMCU', icon: <FaWifi size={32} />, color: 'cyber-purple' },
        { name: 'IoT & Embedded Systems', icon: <FaMicrochip size={32} />, color: 'cyber-magenta' }
      ]
    },
    {
      title: 'Simulation Tools',
      color: 'cyber-yellow',
      items: [
        { name: 'LTSpice', icon: <Activity size={32} />, color: 'cyber-blue' },
        { name: 'Multisim', icon: <BarChart3 size={32} />, color: 'cyber-green' },
        { name: 'Gazebo', icon: <Cog size={32} />, color: 'cyber-purple' },
        { name: 'RViz', icon: <Eye size={32} />, color: 'cyber-yellow' }
      ]
    },
    {
      title: 'Software',
      color: 'cyber-purple',
      items: [
        { name: 'ROS2', icon: <SiRos size={32} />, color: 'cyber-blue' },
        { name: 'Python', icon: <SiPython size={32} />, color: 'cyber-yellow' },
        { name: 'Embedded C/C++', icon: <SiCplusplus size={32} />, color: 'cyber-magenta' },
        { name: 'Linux', icon: <SiLinux size={32} />, color: 'cyber-green' },
        { name: 'Computer Vision', icon: <FaEye size={32} />, color: 'cyber-purple' },
        { name: 'MS Excel', icon: <FileCode size={32} />, color: 'cyber-blue' },
        { name: 'FIGMA', icon: <SiFigma size={32} />, color: 'cyber-magenta' }
      ]
    },
    {
      title: 'Development Tools',
      color: 'cyber-green',
      items: [
        { name: 'STM32CubeIDE', icon: <SiStmicroelectronics size={32} />, color: 'cyber-blue' },
        { name: 'PlatformIO', icon: <SiPlatformio size={32} />, color: 'cyber-purple' },
        { name: 'Arduino IDE', icon: <SiArduino size={32} />, color: 'cyber-green' },
        { name: 'Thonny', icon: <SiPython size={32} />, color: 'cyber-yellow' }
      ]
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

  const techItemVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { 
        duration: 0.5,
        type: "spring",
        stiffness: 120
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
                  <h4 className={`font-orbitron text-lg font-bold mb-6 text-${category.color} text-left flex items-center gap-2`}>
                    <motion.div
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    >
                      <Wrench className={`text-${category.color}`} size={20} />
                    </motion.div>
                    {category.title}
                  </h4>
                  
                  <motion.div 
                    className="flex flex-wrap gap-4"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {category.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.name}
                        variants={techItemVariants}
                        whileHover={{ 
                          scale: 1.1,
                          rotateY: 15,
                          boxShadow: `0 0 20px ${
                            item.color === 'cyber-blue' ? '#00FFFF' :
                            item.color === 'cyber-magenta' ? '#FF00FF' :
                            item.color === 'cyber-yellow' ? '#FFD300' :
                            item.color === 'cyber-purple' ? '#9900FF' :
                            item.color === 'cyber-green' ? '#00FF66' :
                            '#FF0033'
                          }`
                        }}
                        className={`group relative px-6 py-4 bg-${category.color}/10 border border-${category.color}/30 rounded-md font-mono text-sm text-${category.color} hover:bg-${category.color}/20 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col items-center gap-3 min-w-[140px]`}
                      >
                        {/* Animated background effect */}
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-r from-${item.color}/20 via-transparent to-${item.color}/20 opacity-0 group-hover:opacity-100`}
                          animate={{
                            x: ['-100%', '100%']
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                        
                        <div className="relative flex flex-col items-center gap-3">
                          <motion.div
                            className={`text-${item.color} flex items-center justify-center w-12 h-12`}
                            animate={{ 
                              rotate: [0, 5, -5, 0],
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              repeatType: "reverse",
                              delay: itemIndex * 0.1
                            }}
                          >
                            {item.icon}
                          </motion.div>
                          <span className="relative z-10 text-center font-semibold">{item.name}</span>
                        </div>
                        
                        {/* Pulse effect on hover */}
                        <motion.div
                          className={`absolute inset-0 border-2 border-${item.color}/50 rounded-md opacity-0 group-hover:opacity-100`}
                          animate={{
                            scale: [1, 1.05, 1],
                            opacity: [0, 0.5, 0]
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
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