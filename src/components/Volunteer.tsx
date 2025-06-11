import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Lightbulb, BookOpen } from 'lucide-react';

interface VolunteerWork {
  id: number;
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: React.ReactNode;
  iconName: string;
  color: string;
}

const Volunteer: React.FC = () => {
  const volunteerWork: VolunteerWork[] = [
    {
      id: 1,
      title: "STEM Education Mentor",
      organization: "Local Schools Initiative",
      period: "2022 - Present",
      description: "Mentoring high school students in electronics and robotics projects",
      icon: <BookOpen size={24} />,
      iconName: "/src/components/images/tedx.jpeg",
      color: "cyber-blue"
    },
    {
      id: 2,
      title: "Tech Workshop Facilitator",
      organization: "Community Tech Hub",
      period: "2021 - Present",
      description: "Conducting free workshops on basic electronics and programming",
      icon: <Lightbulb size={24} />,
      iconName: "Workshop",
      color: "cyber-magenta"
    },
    {
      id: 3,
      title: "Robotics Club Mentor",
      organization: "Youth Robotics Association",
      period: "2023 - Present",
      description: "Guiding students in robotics competitions and projects",
      icon: <Users size={24} />,
      iconName: "Mentorship",
      color: "cyber-yellow"
    }
  ];

  return (
    <section id="volunteer" className="py-20 bg-cyber-darker relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute h-[1px] w-full bg-cyber-blue transform -rotate-45"
            style={{ top: `${i * 10}%` }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text glitch-text" data-text="VOLUNTEER">VOLUNTEER</span>
            <span className="neon-magenta glitch-text" data-text=" WORK"> WORK</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto">
            Giving back to the community through technology education and mentorship
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {volunteerWork.map((work) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="holo-panel group relative"
              >
                <div className="relative">
                  <motion.div
                    className={`w-12 h-12 rounded-full bg-${work.color}/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className={`text-${work.color}`}>
                      {work.icon}
                    </div>
                    <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-cyber-dark/90 text-white text-xs py-1 px-2 rounded -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      {work.iconName}
                    </span>
                  </motion.div>
                  
                  <h3 className="font-orbitron text-lg font-bold mb-2">{work.title}</h3>
                  <p className="font-mono text-sm text-gray-400 mb-1">{work.organization}</p>
                  <p className="font-mono text-xs text-cyber-blue mb-2">{work.period}</p>
                  <p className="font-mono text-sm text-gray-300">{work.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Volunteer;