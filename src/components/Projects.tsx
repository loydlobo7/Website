import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ExternalLink, Github } from 'lucide-react';

// 🖼️ Import local images
import capImage from './images/cap.png';
import ergometerImage from './images/ergometer.jpeg';
import soilImage from './images/soil.png';
import gasImage from './images/gas.jpeg';
import diceImage from './images/dice.png';
import lineImage from './images/line.jpeg';
import headcountImage from './images/headcount.png';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  source?: string;
  badge?: string;
  details: string;
}

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = ['all', 'ai', 'open-source', 'iot', 'embedded', 'robotics', 'computer-vision', 'safety', 'health'];

  const projects: Project[] = [
    {
      id: 10,
      title: "HeadCount: People Counting for Home Assistant (Open Source)",
      description: "My open source Home Assistant integration that counts people on any camera with local computer vision",
      image: headcountImage,
      tags: ['open-source', 'ai', 'computer-vision', 'iot'],
      link: "https://github.com/loydlobo7/ha-headcount/releases/tag/v1.0.0",
      source: "https://github.com/loydlobo7/ha-headcount",
      details: "HeadCount adds a People count sensor to every camera in Home Assistant, for any camera brand, with detection running locally on the Home Assistant machine. I wrote a small neural-network runtime in pure NumPy to run the YOLOX-Nano model where onnxruntime and OpenCV cannot be installed. Released as v1.0.0 under the MIT licence, installable through HACS, with CI (HACS validation, hassfest, Ruff) and 32 tests at 98% coverage."
    },
    {
      id: 11,
      title: "Home Assistant Core Contribution: Arabic Voice Follow-up",
      description: "Merged open source fix so the Home Assistant voice assistant keeps listening after Arabic questions",
      image: "https://opengraph.githubassets.com/merged/home-assistant/core/pull/197536",
      tags: ['open-source', 'ai'],
      link: "https://github.com/home-assistant/core/pull/197536",
      source: "https://github.com/home-assistant/core/pull/197536/files",
      details: "Home Assistant keeps the microphone open when the assistant's reply ends with a question, so the user can answer without the wake word. It did not recognise the Arabic question mark, so Arabic conversations always ended after a question. I found this while supporting Arabic-speaking users, fixed it with a parametrised multi-language test, and submitted it upstream as PR #197536. It passed all 46 CI checks, was reviewed and merged by the Home Assistant core team, and ships in Home Assistant 2026.12.3."
    },
    {
      id: 12,
      title: "Habit-Learning Automations (CASABOT)",
      description: "On-device engine that detects household routines and suggests automations for approval",
      image: "",
      badge: "AI",
      tags: ['ai', 'iot'],
      link: "#",
      details: "At CASABOT I added 21 automation types (lighting, climate, shading, security, bedtime) to an on-device habit-learning engine in Python and pandas, using rule-based pattern detection on usage history, and wrote 92% of its tests. I cut the LLM verification cost by 86% (14,046 to 2,022 input tokens per check) at identical accuracy by calling the Claude API directly, proven in a 76-call A/B test, and built a detector so the engine learns only from people, not from timers."
    },
    {
      id: 13,
      title: "Smart Home Gateway Platform (CASABOT)",
      description: "Zero-touch setup, 7 bundled integrations and verified OTA firmware updates",
      image: "",
      badge: "IoT",
      tags: ['iot', 'embedded'],
      link: "#",
      details: "Built zero-touch onboarding so CASABOT gateways set up the admin account, voice assistant and 7 integrations on first boot with no setup wizard. Bundled third-party integrations (Loxone, ABB free@home, Tuya, Frigate) into a private Home Assistant fork with repeatable Python update scripts, and designed firmware updates for ESP32-S3 voice satellites through AWS S3 and CloudFront, with version checks and MD5 verification."
    },
    {
      id: 1,
      title: "Hand Gesture Controlled Virtual Steering Wheel For Pc Games!",
      description: "Control PC games using hand gestures with computer vision and real-time gesture detection",
      image: "https://img.youtube.com/vi/SWBh5BFjK2I/hqdefault.jpg",
      tags: ['computer-vision', 'embedded'],
      link: "https://www.youtube.com/watch?v=SWBh5BFjK2I",
      details: "This project replaces physical steering hardware with hand gestures, allowing users to control car games like Traffic Racer or GTA using only a webcam..."
    },
    {
      id: 2,
      title: "Motorized Ergometer with feedback from paralysed patient vitals (BPM)",
      description: "Adaptive ergometer for paralyzed patients using real-time pulse data to control motor functions",
      image: ergometerImage,
      tags: ['health', 'embedded', 'iot'],
      link: "https://docs.google.com/document/d/16NF4rP4cjCNHtX7ER0DWaoOhXaCxRPoeg4tJi0oQNIw/edit?usp=sharing",
      details: "Developing an adaptive ergometer designed for paralyzed individuals, using real-time pulse data to control motor functions..."
    },
    {
      id: 3,
      title: "IoT Soil Moisture Detection & Auto Watering",
      description: "Smart agriculture system with real-time monitoring and automated watering based on soil conditions",
      image: soilImage,
      tags: ['iot', 'embedded'],
      link: "https://www.youtube.com/watch?v=NKY-yCzh5bQ&t=1s",
      details: "An IoT-based soil moisture detection and automatic watering system to promote efficient water usage in agriculture and gardening..."
    },
    {
      id: 4,
      title: "LPG Gas Leakage Detector with GSM Technology",
      description: "Safety system with real-time gas monitoring and SMS alerts via GSM technology",
      image: gasImage,
      tags: ['safety', 'iot', 'embedded'],
      link: "https://docs.google.com/document/d/1C4cRkubpev5RzzgbSf49fD35b_ed4IWZ_S6HKkM2I68/edit?usp=sharing",
      details: "An LPG leakage detector using GSM technology for enhanced safety and real-time alerts..."
    },
    {
      id: 5,
      title: "A Cap That Doesn't Allow You To Touch Your Face (COVID-19 Safety)",
      description: "Smart cap with proximity sensors to prevent face-touching and reduce virus transmission",
      image: capImage,
      tags: ['safety', 'health', 'embedded'],
      link: "https://www.youtube.com/watch?v=f1_TyxgocZI",
      details: "A unique cap that helps prevent face-touching, using sensors that detect proximity and trigger an alert..."
    },
    {
      id: 6,
      title: "Arduino Electronic Dice",
      description: "Digital dice system using Arduino with LED display and random number generation",
      image: diceImage,
      tags: ['embedded', 'robotics'],
      link: "https://www.youtube.com/watch?v=Qtt5dE4TtE8&t=1s",
      details: "Created an electronic dice using Arduino that generates random numbers and displays them through LEDs..."
    },
    {
      id: 7,
      title: "Multi-Terrain Inspection Robot on ROS2",
      description: "Autonomous robot for terrain inspection using ROS2 framework with advanced navigation",
      image: "https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['robotics', 'embedded', 'computer-vision'],
      link: "#",
      details: "A multi-terrain inspection robot developed using ROS2 to autonomously inspect environments..."
    },
    {
      id: 8,
      title: "Smart Home Automation System",
      description: "Complete IoT-based home automation with mobile app control and voice commands",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['iot', 'embedded'],
      link: "#",
      details: "Smart home system to control lights, fans, and appliances via app and voice..."
    },
    {
      id: 9,
      title: "PID and Non-PID Line Follower Robot",
      description: "Line follower robot with both PID and traditional control modes",
      image: lineImage,
      tags: ['iot', 'embedded'],
      link: "#",
      details: "Designed and built a high-performance line follower robot using PID and non-PID algorithms..."
    },
  ];

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter((project) => project.tags.includes(activeCategory));

  const closeModal = () => setSelectedProject(null);
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <section id="projects" className="py-12 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-cyber-grid-size opacity-10 z-0"></div>
      <div className="container mx-auto px-4 relative z-10" ref={containerRef}>
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true, margin: "-100px" }}>
          <h2 className="font-orbitron text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-center">
            <span className="neon-text">LATEST</span>
            <span className="neon-magenta"> PROJECTS</span>
          </h2>
          <p className="text-center font-mono text-sm md:text-base text-gray-400 mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Exploring the intersection of hardware, software and AI
          </p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12 px-2">
            {categories.map((category) => (
              <button key={category} onClick={() => setActiveCategory(category)}
                className={`px-2 md:px-4 py-1 md:py-2 font-mono text-xs md:text-sm uppercase transition-all ${activeCategory === category ? 'bg-cyber-blue/20 border border-cyber-blue text-cyber-blue' : 'bg-transparent border border-gray-700 text-gray-400 hover:border-cyber-blue/50 hover:text-cyber-blue/50'}`}>
                {category.replace('-', ' ')}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} viewport={{ once: true, margin: "-50px" }}
                className="group relative bg-cyber-dark/50 rounded-lg overflow-hidden border border-cyber-blue/30 hover:border-cyber-blue/60 transition-all duration-300">
                <div className="h-40 md:h-48 bg-cover bg-center relative overflow-hidden" style={{ backgroundImage: project.image ? `url(${project.image})` : "linear-gradient(135deg, rgba(0,255,255,0.25), rgba(255,0,255,0.25))" }}>
                  {!project.image && project.badge && (
                    <span className="absolute inset-0 flex items-center justify-center font-orbitron text-4xl font-bold neon-text">{project.badge}</span>
                  )}
                  <div className="absolute inset-0 bg-cyber-dark/20 group-hover:bg-cyber-dark/10 transition-all duration-300"></div>
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="font-orbitron text-base md:text-lg font-bold mb-2 text-white group-hover:text-cyber-blue transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs md:text-sm text-gray-300 mb-3 line-clamp-2 md:line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 md:gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue text-xs px-2 py-1 rounded font-mono">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-xs text-gray-400 font-mono">+{project.tags.length - 3}</span>
                    )}
                  </div>
                  <button onClick={() => setSelectedProject(project)} className="flex items-center gap-2 font-mono text-xs md:text-sm text-cyber-blue bg-cyber-blue/10 backdrop-blur-sm border border-cyber-blue/30 px-3 py-2 rounded hover:bg-cyber-blue/20 transition-all duration-300 w-full justify-center">
                    View Details <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleOverlayClick}
            className="fixed inset-0 bg-cyber-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto holo-panel bg-cyber-dark">
              <button onClick={closeModal} className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-cyber-dark/80 hover:bg-cyber-red/20 text-gray-400 hover:text-white rounded-full transition-all duration-200" aria-label="Close modal">
                <X size={20} />
              </button>
              <div className="h-48 md:h-64 bg-cover bg-center -mx-6 -mt-6 mb-6 relative"
                style={{ backgroundImage: selectedProject.image ? `url(${selectedProject.image})` : "linear-gradient(135deg, rgba(0,255,255,0.25), rgba(255,0,255,0.25))" }}>
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-cyber-dark/70 to-transparent"></div>
              </div>
              <div className="px-4 md:px-6 pb-6">
                <h3 className="font-orbitron text-xl md:text-2xl font-bold mb-2 neon-text">
                  {selectedProject.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="bg-cyber-blue/10 text-cyber-blue text-xs px-2 py-1 rounded font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-sm md:text-base text-gray-300 mb-6 leading-relaxed">
                  {selectedProject.details}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  {selectedProject.link !== "#" && (
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-cyber-blue/20 border border-cyber-blue/50 px-4 py-2 font-mono text-sm hover:bg-cyber-blue/30 transition-colors rounded">
                      View Live Demo <ExternalLink size={16} />
                    </a>
                  )}
                  {selectedProject.source && (
                    <a href={selectedProject.source} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-cyber-purple/20 border border-cyber-purple/50 px-4 py-2 font-mono text-sm hover:bg-cyber-purple/30 transition-colors rounded">
                    Source Code <Github size={16} />
                  </a>
                  )}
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
