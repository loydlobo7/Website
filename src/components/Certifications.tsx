import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Globe, Cpu, Shield, Code, Trophy, Star, Medal, Target } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  icon: React.ReactNode;
  iconName: string;
  color: string;
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: React.ReactNode;
  iconName: string;
  color: string;
  category: string;
}

const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      id: 1,
      title: "The Complete Python Bootcamp From Zero to Hero in Python",
      issuer: "Jose Portilla, Pierian Training",
      date: "2023",
      icon: <Sheild size={24} />,
      iconName: "Python",
      color:"cyber-magenta"
    },
    {
      id: 2,
      title: "The Altium Education PCB Design Course",
      issuer: "Altium Education",
      date: "Feb-2025",
      icon: <Cpu size={24} />,
      iconName: "PCB Design",
      color:  "cyber-blue"
    },
    {
      id: 3,
      title: "Python BootCamp",
      issuer: "St Joseph Engineering College",
      date: "Feb-2023",
      icon: <Code size={24} />,
      iconName: "Python Bootcamp",
      color: "cyber-yellow"
    }
  ];

  const achievements: Achievement[] = [
    {
      id: 1,
      title: "Winner - Line Follower Bot In National Institute of Technology Calicut",
      description: " Won 1st prize in Line Follower Bot in NIT Calicut.",
      date: "2023",
      icon: <Trophy size={24} />,
      iconName: "Championship",
      color: "cyber-yellow",
      category: "Competition"
    },
    {
      id: 2,
      title: "Maze Solver",
      description: " Maze Solver Participated in IIT Bombay Techfest A national Level competition. ",
      date: "2023",
      icon: <Star size={24} />,
      iconName: "Innovation",
      color: "cyber-blue",
      category: "Innovation"
    },
    {
      id: 3,
      title: "IEEE Student Paper Award",
      description: "Outstanding research paper on 'Low-Power Wireless Sensor Networks'",
      date: "2023",
      icon: <Medal size={24} />,
      iconName: "Research",
      color: "cyber-magenta",
      category: "Academic"
    },
    {
      id: 4,
      title: "Hackathon Winner - TechFest 2023",
      description: "Developed real-time health monitoring wearable device in 48 hours",
      date: "2023",
      icon: <Target size={24} />,
      iconName: "Hackathon",
      color: "cyber-purple",
      category: "Competition"
    },
    {
      id: 5,
      title: "YouTube Creator Milestone",
      description: "Reached 125K+ subscribers sharing electronics and engineering content",
      date: "2024",
      icon: <Globe size={24} />,
      iconName: "Content Creation",
      color: "cyber-red",
      category: "Content"
    },
    {
      id: 6,
      title: "Dean's List Recognition",
      description: "Consistent academic excellence with CGPA above 9.0",
      date: "2022-2024",
      icon: <BookOpen size={24} />,
      iconName: "Academic Excellence",
      color: "cyber-green",
      category: "Academic"
    }
  ];

  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-cyber-grid-size opacity-10 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text glitch-text" data-text="CERTIFICATIONS">CERTIFICATIONS</span>
            <span className="neon-magenta glitch-text" data-text=" & ACHIEVEMENTS"> & ACHIEVEMENTS</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto">
            Validated expertise, continuous learning, and recognition in cutting-edge technologies
          </p>
          
          {/* Professional Certifications */}
          <div className="mb-16">
            <h3 className="font-orbitron text-xl font-bold mb-8 text-center neon-blue">
              PROFESSIONAL CERTIFICATIONS
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="holo-panel group relative"
                >
                  <div className="relative">
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-${cert.color}/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className={`text-${cert.color}`}>
                        {cert.icon}
                      </div>
                      <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-cyber-dark/90 text-white text-xs py-1 px-2 rounded -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        {cert.iconName}
                      </span>
                    </motion.div>
                    
                    <h4 className="font-orbitron text-lg font-bold mb-2">{cert.title}</h4>
                    <p className="font-mono text-sm text-gray-400 mb-1">{cert.issuer}</p>
                    <p className="font-mono text-xs text-cyber-blue">{cert.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements & Awards */}
          <div>
            <h3 className="font-orbitron text-xl font-bold mb-8 text-center neon-magenta">
              ACHIEVEMENTS & AWARDS
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: achievement.id % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: (achievement.id - 1) * 0.1 }}
                  viewport={{ once: true }}
                  className="holo-panel group relative"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-${achievement.color}/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <div className={`text-${achievement.color}`}>
                        {achievement.icon}
                      </div>
                      <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-cyber-dark/90 text-white text-xs py-1 px-2 rounded -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap z-10">
                        {achievement.iconName}
                      </span>
                    </motion.div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-orbitron text-lg font-bold">{achievement.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded bg-${achievement.color}/10 text-${achievement.color} font-mono`}>
                          {achievement.category}
                        </span>
                      </div>
                      <p className="font-mono text-sm text-gray-300 mb-2 leading-relaxed">
                        {achievement.description}
                      </p>
                      <p className="font-mono text-xs text-cyber-blue">{achievement.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            <div className="text-center holo-panel">
              <div className="text-2xl font-orbitron font-bold neon-blue mb-1">3+</div>
              <div className="font-mono text-sm text-gray-400">Certifications</div>
            </div>
            
            <div className="text-center holo-panel">
              <div className="text-2xl font-orbitron font-bold neon-magenta mb-1">6+</div>
              <div className="font-mono text-sm text-gray-400">Awards</div>
            </div>
            
            <div className="text-center holo-panel">
              <div className="text-2xl font-orbitron font-bold neon-yellow mb-1">125K+</div>
              <div className="font-mono text-sm text-gray-400">YouTube Subs</div>
            </div>
            
            <div className="text-center holo-panel">
              <div className="text-2xl font-orbitron font-bold neon-purple mb-1">9.0+</div>
              <div className="font-mono text-sm text-gray-400">CGPA</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;