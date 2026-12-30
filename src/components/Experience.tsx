import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase as BriefcaseBusiness } from 'lucide-react';
import ukshatiLogo from "./images/ukshati copy.jpg";
import nitkLogo from "./images/nitk3.jpg";
import terrorbullLogo from "./images/terrorbull.png";
import casabotLogo from "./images/casabot.png";


interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  technologies: string[];
  logo?: string;
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 0,
      title: "Embedded Engineer",
      company: "CASABOT",
      period: "AUG:2025 - DEC:2026",
      description: [
        "Cut LLM token use by 86% (14,046 to 2,022 per check) at identical accuracy by calling the Claude API directly; proven in a 76-call A/B test",
        "Added 21 automation types to an on-device habit-learning engine (Python, pandas) using rule-based pattern detection on usage history; wrote 92% of its tests",
        "Led a safety review of AI-generated automations, fixing 6 unsafe templates and a data-loss defect",
        "Built zero-touch onboarding: gateways set up admin, voice and 7 integrations on first boot",
        "Bundled 7 third-party smart home integrations (Loxone, Tuya, Frigate and more) with repeatable update scripts"
      ],
      technologies: ["Python", "Claude API", "Home Assistant", "Docker", "AWS", "ESPHome"],
      logo: casabotLogo
    },
    {
      id: 1,
      title: "Embedded System Engineer",
      company: "Ukshati Technologies",
      location: "Mangalore, India",
      period: "FEB:2025 - MAY:2025",
      description: [
        "Lead development of LoRa Mobile Based Remote Controller Using Stm32 & Uart communication",
        "Working on Low Power System, Embedded C/C++, STM32CubeIDE, MicroPython, PCB Design, Testing and Validation, Hardware Integration, IoT connectivity."
      ],
      technologies: ["Analog Design", "Embedded Systems", "Firmware", "PCB Designing"],
      logo: ukshatiLogo
    },
    {
      id: 2,
      title: "Research And Development Intern",
      company: "National Institute of Technology Karnataka (NITK)",
      location: "Suratkal, India",
      period: "AUG:2024 - SEP:2024",
      description: [
        "Dept. of CENTRE FOR SYSTEM DESIGN (CSD)",
        "Research and development of a Motorized Ergometer with feedback from paralysed patient vitals (BPM)",
        "Lead Developer of Ergometer which helps paralyse Paitent to Exercise."
      ],
      technologies: ["ESP32","I2C Communication", "Embedded Systems", "Testing", "Prototyping"],
      logo: nitkLogo
    },
    {
      id: 4,
      title: "Embedded Systems Intern",
      company: "Varcons Technologies",
      period: "OCT:2023 - DEC:2023",
      description: [
        "Designed PCBs and built live Grafana dashboards for a Smart Parking System"
      ],
      technologies: ["PCB Design", "IoT", "Grafana"]
    },
    {
      id: 3,
      title: "Hardware Design Engineer",
      company: "TerrorBull Robotics",
      location: "Mangalore, India",
      period: "AUG:2022 - JAN:2023",
      description: [
        "Designed & Developed the Line Follower Bots PID & Non-PID Bots",
        "Won & Participated in Technical Events"
      ],
      technologies: ["Electronics", "Arduino", "PID", "C/C++"],
      logo: terrorbullLogo
    }
  ];

  return (
    <section id="experience" className="py-20 bg-cyber-darker relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-cyber-blue/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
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
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text">PROFESSIONAL</span>
            <span className="neon-magenta"> EXPERIENCE</span>
          </h2>

          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto">
            Building my career through challenging roles and innovative projects
          </p>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-cyber-blue/30" />

            <div className="flex flex-col gap-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={`relative w-full md:w-1/2 px-4 ${
                    index % 2 === 0 ? "md:self-start text-left" : "md:self-end text-right"
                  }`}
                >
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyber-blue rounded-full border-4 border-cyber-darker z-10" />

                  <div className="bg-cyber-dark p-6 rounded-2xl shadow-md border border-cyber-blue/30 holo-panel">
                    <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center p-1">
  {experience.logo ? (
    <img
      src={experience.logo}
      alt={`${experience.company} logo`}
      className="w-full h-full object-contain rounded-full"
    />
  ) : (
    <BriefcaseBusiness size={22} className="text-cyber-blue" />
  )}
</div>

                      <div>
                        <h3 className="font-orbitron text-lg font-bold mb-1 neon-magenta">
                          {experience.title}
                        </h3>
                        <p className="font-mono text-sm text-cyber-blue">{experience.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3 text-sm justify-start md:justify-start">
                      <div className="flex items-center gap-1 text-cyber-yellow">
                        <Calendar size={14} />
                        <span className="font-mono">{experience.period}</span>
                      </div>

                      {experience.location && (
                        <div className="flex items-center gap-1 text-cyber-purple">
                          <MapPin size={14} />
                          <span className="font-mono">{experience.location}</span>
                        </div>
                      )}
                    </div>

                    <ul className="font-mono text-sm space-y-1 mb-3 list-disc list-inside text-gray-300">
                      {experience.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-cyber-blue/10 text-cyber-blue text-xs px-2 py-1 rounded font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;