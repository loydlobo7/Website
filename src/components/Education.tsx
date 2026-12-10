import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, GraduationCap } from "lucide-react";
import sjecLogo from "./images/sjec.jpg";
import pucLogo from "./images/puc.png";


interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
  logo: string;
}

const Education: React.FC = () => {
  const education: EducationItem[] = [
    {
      id: 1,
      degree: "Bachelor of Engineering in Electronics & Communication",
      institution: "St. Joseph Engineering College, Vamanjoor",
      location: "Mangalore, India",
      period: "2021 - 2025",
      description: [
        "Focused on embedded systems, analog and digital circuits",
        "Completed a final year project on Multi Terrain Inspection Bot on Ros2",
        "Active member of the robotics club",
      ],
      technologies: ["C", "Python", "Embedded C", "Microcontrollers"],
      logo: sjecLogo, // ensure this path is correct or move to /public/images/
    },
    {
      id: 2,
      degree: "Physics, Chemistry, Maths, Biology (PCMB)",
      institution: "Pre University College",
      location: "Byndoor, India",
      period: "2019 - 2021",
      description: ["Learned physics, chemistry, maths & biology"],
      technologies: ["Science"],
      logo: pucLogo,
    },
  ];

  return (
    <section
      id="education"
      className="relative py-20 bg-cyber-darker"
      style={{ minHeight: "700px" }}
    >
      {/* VERTICAL CENTER LINE */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[3px] bg-cyber-pink/70 rounded-full"
        style={{ height: "100%", zIndex: 0 }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text">ACADEMIC</span>
            <span className="neon-magenta"> EDUCATION</span>
          </h2>

          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto">
            My academic journey through institutions and skills gained
          </p>

          <div className="max-w-5xl mx-auto">
            {education.map((edu, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.3 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={`relative w-full md:w-1/2 p-6 pt-10 pl-16 bg-cyber-dark rounded holo-panel border border-cyber-blue my-8 ${
                    isLeft ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                  }`}
                >
                  {/* College Logo in Top Left */}
                  <div className="absolute top-2 left-2 w-12 h-12 rounded-full overflow-hidden bg-white/10 p-1">
                    <img
                      src={edu.logo}
                      alt={`${edu.institution} logo`}
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>

                  {/* Graduation Cap Icon */}
                  <div
                    className={`absolute top-8 w-10 h-10 rounded-full border-2 border-cyber-magenta bg-cyber-darker text-cyber-magenta flex justify-center items-center shadow-neon ${
                      isLeft ? "right-[-44px]" : "left-[-44px]"
                    } z-20`}
                  >
                    <GraduationCap size={26} strokeWidth={2} />
                  </div>

                  <h3 className="font-orbitron text-lg font-bold mb-1 neon-magenta">
                    {edu.degree}
                  </h3>

                  <div className="flex flex-wrap gap-4 mb-3 text-sm">
                    <div className="flex items-center gap-1 text-cyber-blue">
                      <Calendar size={16} />
                      <span className="font-mono">{edu.period}</span>
                    </div>

                    <div className="flex items-center gap-1 text-cyber-purple">
                      <MapPin size={16} />
                      <span className="font-mono">{edu.location}</span>
                    </div>
                  </div>

                  <ul className="font-mono text-sm space-y-1 mb-3 list-disc list-inside text-gray-300">
                    {edu.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {edu.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-cyber-blue/10 text-cyber-blue text-xs px-2 py-1 rounded font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
