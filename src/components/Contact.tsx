import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Twitter,
  Instagram,
  Send,
  AlertCircle
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-cyber-grid-size opacity-10 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text glitch-text" data-text="ESTABLISH">ESTABLISH</span>
            <span className="neon-magenta glitch-text" data-text=" CONNECTION"> CONNECTION</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto">
            Interested in collaboration or have a project in mind? Let's connect and discuss how we can work together
          </p>
          
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h3 className="font-orbitron text-xl font-bold mb-6 neon-yellow">
                CONTACT INFORMATION
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyber-yellow/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-cyber-yellow" size={20} />
                  </div>
                  <div>
                    <h4 className="font-mono text-sm text-gray-400 mb-1">Email</h4>
                    <p className="font-mono text-white">lloydlobo7@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyber-magenta/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-cyber-magenta" size={20} />
                  </div>
                  <div>
                    <h4 className="font-mono text-sm text-gray-400 mb-1">Phone</h4>
                    <p className="font-mono text-white">+91 7338243501</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-cyber-blue/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-cyber-blue" size={20} />
                  </div>
                  <div>
                    <h4 className="font-mono text-sm text-gray-400 mb-1">Location</h4>
                    <p className="font-mono text-white">Mangalore, India</p>
                  </div>
                </div>
              </div>
              
              <h3 className="font-orbitron text-xl font-bold mt-12 mb-6 neon-purple">
                SOCIAL CONNECTIONS
              </h3>
              
              <div className="flex gap-4">
                <motion.a 
                  href="mailto:lloydlobo7@gmail.com"
                  whileHover={{ scale: 1.2 }}
                  className="w-10 h-10 rounded-full bg-cyber-blue/10 flex items-center justify-center hover:bg-cyber-blue/20 transition-colors"
                >
                  <Mail className="text-cyber-blue" size={20} />
                </motion.a>
                
                <motion.a 
                  href="#"
                  whileHover={{ scale: 1.2 }}
                  className="w-10 h-10 rounded-full bg-cyber-magenta/10 flex items-center justify-center hover:bg-cyber-magenta/20 transition-colors"
                >
                  <Instagram className="text-cyber-magenta" size={20} />
                </motion.a>
                
                <motion.a 
                  href="#"
                  whileHover={{ scale: 1.2 }}
                  className="w-10 h-10 rounded-full bg-cyber-yellow/10 flex items-center justify-center hover:bg-cyber-yellow/20 transition-colors"
                >
                  <Linkedin className="text-cyber-yellow" size={20} />
                </motion.a>
              </div>
              
              <div className="mt-12 p-6 holo-panel">
                <h4 className="font-orbitron text-lg font-bold mb-4 neon-text">AVAILABLE FOR FREELANCE</h4>
                <p className="font-mono text-sm text-gray-300">
                  Currently accepting new projects and consulting opportunities in embedded systems, IoT development,Software Development, and hardware design.
                </p>
              </div>
            </div>
            
            {/* Contact Form */}
            <div>
              <h3 className="font-orbitron text-xl font-bold mb-6 neon-text">
                SEND MESSAGE
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-mono text-sm text-gray-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-cyber-dark/50 border border-cyber-blue/30 rounded px-4 py-3 font-mono text-white focus:outline-none focus:border-cyber-blue transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block font-mono text-sm text-gray-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-cyber-dark/50 border border-cyber-blue/30 rounded px-4 py-3 font-mono text-white focus:outline-none focus:border-cyber-blue transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block font-mono text-sm text-gray-400 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-cyber-dark/50 border border-cyber-blue/30 rounded px-4 py-3 font-mono text-white focus:outline-none focus:border-cyber-blue transition-colors"
                    placeholder="Enter subject"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block font-mono text-sm text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-cyber-dark/50 border border-cyber-blue/30 rounded px-4 py-3 font-mono text-white focus:outline-none focus:border-cyber-blue transition-colors"
                    placeholder="Enter your message"
                  ></textarea>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className={`flex items-center justify-center gap-2 w-full py-3 font-orbitron text-white transition-all ${
                    formStatus === 'submitting' 
                      ? 'bg-cyber-blue/50 cursor-wait' 
                      : 'bg-cyber-blue hover:bg-cyber-blue/80'
                  }`}
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      SENDING...
                    </>
                  ) : (
                    <>
                      SEND MESSAGE <Send size={16} />
                    </>
                  )}
                </motion.button>
                
                {formStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-cyber-green/20 border border-cyber-green text-cyber-green p-4 rounded font-mono text-sm flex items-start gap-2"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <AlertCircle size={16} />
                    </div>
                    <p>Your message has been sent successfully! I'll get back to you soon.</p>
                  </motion.div>
                )}
                
                {formStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-cyber-red/20 border border-cyber-red text-cyber-red p-4 rounded font-mono text-sm flex items-start gap-2"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <AlertCircle size={16} />
                    </div>
                    <p>There was an error sending your message. Please try again later.</p>
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;