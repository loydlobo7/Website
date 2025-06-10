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
  
  const categories = ['all', 'embedded', 'iot', 'robotics', 'power'];
  
  const projects: Project[] = [
    {
      id: 1,
      title: "NeuraPulse",
      description: "Brain-computer interface for assistive technology applications",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['embedded', 'iot'],
      link: "#",
      details: "NeuraPulse is a cutting-edge brain-computer interface designed to help people with mobility impairments. The system uses advanced signal processing algorithms to interpret brain waves and translate them into control signals for external devices."
    },
    {
      id: 2,
      title: "QuantumGrid",
      description: "Smart power distribution system with AI load balancing",
      image: "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['power', 'iot'],
      link: "#",
      details: "QuantumGrid revolutionizes power distribution by implementing an AI-driven load balancing system. The technology optimizes electricity usage across industrial facilities, reducing energy waste by up to 30%."
    },
    {
      id: 3,
      title: "AeroSwarm",
      description: "Autonomous drone swarm with mesh networking capabilities",
      image: "https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      tags: ['robotics', 'embedded'],
      link: "#",
      details: "AeroSwarm enables coordinated operation of multiple autonomous drones using advanced mesh networking. Each drone is equipped with custom flight controllers and collision avoidance sensors."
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
                {category}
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
                  <a 
                    href={selectedProject.link} 
                    className="flex items-center gap-2 bg-cyber-blue/20 border border-cyber-blue/50 px-4 py-2 font-mono text-sm hover:bg-cyber-blue/30 transition-colors rounded"
                  >
                    View Live Demo <ExternalLink size={16} />
                  </a>
                  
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