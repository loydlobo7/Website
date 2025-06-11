import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ExternalLink, Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  details: string;
}

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const categories = ['all', 'embedded', 'iot', 'robotics', 'computer-vision', 'safety', 'health'];
  
  const projects: Project[] = [
    {
      id: 1,
      title: "Hand Gesture Controlled Virtual Steering Wheel",
      description: "Control PC games using hand gestures with computer vision and real-time gesture detection",
      image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['computer-vision', 'embedded'],
      link: "https://www.youtube.com/watch?v=SWBh5BFjK2I",
      details: "This project replaces physical steering hardware with hand gestures, allowing users to control car games like Traffic Racer or GTA using only a webcam. Built entirely in Python, it uses real-time computer vision and gesture detection to simulate keyboard inputs like W, A, S, and D — letting users steer, accelerate, and brake without touching a keyboard or controller."
    },
    {
      id: 2,
      title: "Motorized Ergometer with BPM Feedback",
      description: "Adaptive ergometer for paralyzed patients using real-time pulse data to control motor functions",
      image: "https://images.pexels.com/photos/6111563/pexels-photo-6111563.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['health', 'embedded', 'iot'],
      link: "#",
      details: "Developing an adaptive ergometer designed for paralyzed individuals, using real-time pulse data to control motor functions. The device adjusts workout intensity based on heart rate, improving accessibility and providing tailored rehabilitation sessions. Research and development of a Motorized Ergometer with feedback from paralysed patient vitals (BPM)."
    },
    {
      id: 3,
      title: "IoT Soil Moisture Detection & Auto Watering",
      description: "Smart agriculture system with real-time monitoring and automated watering based on soil conditions",
      image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['iot', 'embedded'],
      link: "https://www.youtube.com/watch?v=NKY-yCzh5bQ&t=1s",
      details: "I recently developed an IoT-based soil moisture detection and automatic watering system to promote efficient water usage in agriculture and gardening. This system continuously monitors soil moisture levels and automatically waters plants when moisture falls below a set threshold, optimizing plant health and water conservation. Key Features: Real-Time Monitoring using IoT sensors, Automated Watering mechanism, and Water Conservation through precise water delivery."
    },
    {
      id: 4,
      title: "LPG Gas Leakage Detector with GSM",
      description: "Safety system with real-time gas monitoring and SMS alerts via GSM technology",
      image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['safety', 'iot', 'embedded'],
      link: "#",
      details: "We recently developed an LPG leakage detector that uses GSM technology for enhanced safety and real-time alerts. This project combines gas detection sensors with a GSM module to automatically notify users via SMS in the event of an LPG leak, ensuring a quick response to prevent accidents. Key Features: Real-time Gas Monitoring, GSM Alert System with instant SMS notifications, and Enhanced Safety for households and commercial spaces."
    },
    {
      id: 5,
      title: "COVID-19 Face Touch Prevention Cap",
      description: "Smart cap with proximity sensors to prevent face-touching and reduce virus transmission",
      image: "https://images.pexels.com/photos/4167541/pexels-photo-4167541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['safety', 'health', 'embedded'],
      link: "https://www.youtube.com/watch?v=f1_TyxgocZI",
      details: "I developed a unique cap that helps prevent face-touching, a simple yet effective way to reduce the spread of viruses like COVID-19. This cap uses a sensor mechanism that detects when hands come too close to the face and triggers a gentle alert, reminding the wearer to avoid touching their face. Project Highlights: Proximity Detection, COVID-19 Safety awareness, and Innovation for Health with an easy-to-wear everyday solution."
    },
    {
      id: 6,
      title: "Arduino Electronic Dice",
      description: "Digital dice system using Arduino with LED display and random number generation",
      image: "https://images.pexels.com/photos/1111597/pexels-photo-1111597.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['embedded', 'robotics'],
      link: "https://www.youtube.com/watch?v=Qtt5dE4TtE8&t=1s",
      details: "Created an electronic dice using Arduino that generates random numbers and displays them through LEDs. This project demonstrates basic embedded programming, random number generation, and LED control systems. Perfect for board games and educational purposes, showcasing fundamental Arduino programming and circuit design skills."
    },
    {
      id: 7,
      title: "Multi-Terrain Inspection Robot on ROS2",
      description: "Autonomous robot for terrain inspection using ROS2 framework with advanced navigation",
      image: "https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['robotics', 'embedded', 'computer-vision'],
      link: "#",
      details: "Final year project developing a multi-terrain inspection robot using ROS2 (Robot Operating System 2). The robot is designed to navigate various terrains autonomously while performing inspection tasks. Features include advanced sensor integration, path planning algorithms, obstacle avoidance, and real-time data collection for inspection purposes."
    },
    {
      id: 8,
      title: "Smart Home Automation System",
      description: "Complete IoT-based home automation with mobile app control and voice commands",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['iot', 'embedded'],
      link: "#",
      details: "Comprehensive smart home automation system that allows users to control lights, fans, appliances, and security systems through a mobile application and voice commands. The system integrates multiple sensors, actuators, and communication protocols to create a seamless smart home experience with energy monitoring and scheduling capabilities."
    }
  ];
  
  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.tags.includes(activeCategory));

  const closeModal = () => {
    setSelectedProject(null);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-cyber-grid-size opacity-10 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text">LATEST</span>
            <span className="neon-magenta"> PROJECTS</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-8 max-w-2xl mx-auto">
            Exploring the intersection of hardware and software through innovative electronic systems
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 font-mono text-sm uppercase transition-all ${
                  activeCategory === category 
                    ? 'bg-cyber-blue/20 border border-cyber-blue text-cyber-blue' 
                    : 'bg-transparent border border-gray-700 text-gray-400 hover:border-cyber-blue/50 hover:text-cyber-blue/50'
                }`}
              >
                {category.replace('-', ' ')}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative"
              >
                <div 
                  className="h-48 bg-cover bg-center rounded-lg overflow-hidden"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-cyber-black to-transparent opacity-80"></div>
                  
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <h3 className="font-orbitron text-lg font-bold mb-1 group-hover:text-cyber-blue transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="font-mono text-sm text-gray-300 mb-2 line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="bg-cyber-blue/10 text-cyber-blue text-xs px-2 py-0.5 rounded font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1 font-mono text-xs text-cyber-blue opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      View Details <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
                
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyber-blue transition-all duration-300 rounded-lg pointer-events-none"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleOverlayClick}
            className="fixed inset-0 bg-cyber-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto holo-panel bg-cyber-dark"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-cyber-dark/80 hover:bg-cyber-red/20 text-gray-400 hover:text-white rounded-full transition-all duration-200"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
              
              <div className="h-64 bg-cover bg-center -mx-6 -mt-6 mb-6 relative"
                style={{ backgroundImage: `url(${selectedProject.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-cyber-dark/70 to-transparent"></div>
              </div>
              
              <div className="px-6 pb-6">
                <h3 className="font-orbitron text-2xl font-bold mb-2 neon-text">
                  {selectedProject.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="bg-cyber-blue/10 text-cyber-blue text-xs px-2 py-1 rounded font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <p className="font-mono text-gray-300 mb-6 leading-relaxed">
                  {selectedProject.details}
                </p>
                
                <div className="flex gap-4">
                  {selectedProject.link !== "#" && (
                    <a 
                      href={selectedProject.link} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-cyber-blue/20 border border-cyber-blue/50 px-4 py-2 font-mono text-sm hover:bg-cyber-blue/30 transition-colors rounded"
                    >
                      View Live Demo <ExternalLink size={16} />
                    </a>
                  )}
                  
                  <a 
                    href="#" 
                    className="flex items-center gap-2 bg-cyber-purple/20 border border-cyber-purple/50 px-4 py-2 font-mono text-sm hover:bg-cyber-purple/30 transition-colors rounded"
                  >
                    Source Code <Github size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;