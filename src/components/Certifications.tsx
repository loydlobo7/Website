import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Globe, Cpu, Shield, Code } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  icon: React.ReactNode;
  iconName: string;
  color: string;
}

const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      id: 1,
      title: "Advanced Embedded Systems",
      issuer: "ARM Education",
      date: "2023",
      icon: <Cpu size={24} />,
      iconName: "Embedded Systems",
      color: "cyber-blue"
    },
    {
      id: 2,
      title: "IoT Security Specialist",
      issuer: "IoT Security Foundation",
      date: "2023",
      icon: <Shield size={24} />,
      iconName: "Security",
      color: "cyber-magenta"
    },
    {
      id: 3,
      title: "FPGA Design Expert",
      issuer: "Intel FPGA Academy",
      date: "2022",
      icon: <Code size={24} />,
      iconName: "FPGA",
      color: "cyber-yellow"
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
            <span className="neon-text glitch-text" data-text="PROFESSIONAL">PROFESSIONAL</span>
            <span className="neon-magenta glitch-text" data-text=" CERTIFICATIONS"> CERTIFICATIONS</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto">
            Validated expertise and continuous learning in cutting-edge technologies
          </p>
          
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
                  
                  <h3 className="font-orbitron text-lg font-bold mb-2">{cert.title}</h3>
                  <p className="font-mono text-sm text-gray-400 mb-1">{cert.issuer}</p>
                  <p className="font-mono text-xs text-cyber-blue">{cert.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;