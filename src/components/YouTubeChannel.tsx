import React from 'react';
import { motion } from 'framer-motion';
import { Play, ThumbsUp, Users } from 'lucide-react';

const YouTubeChannel: React.FC = () => {
  const videos = [
    {
      id: 1,
      title: "I Turned My Hands Into a Virtual Steering Wheel!!",
      thumbnail: "https://img.youtube.com/vi/SWBh5BFjK2I/hqdefault.jpg",
      url: "https://www.youtube.com/watch?v=SWBh5BFjK2I",
      views: "12K",
      likes: "1.2K",
      duration: "10:05"
    },
    {
      id: 2,
      title: "Make Your Own Dice With Arduino!!!",
      thumbnail: "https://img.youtube.com/vi/Qtt5dE4TtE8/hqdefault.jpg",
      url: "https://www.youtube.com/watch?v=Qtt5dE4TtE8&t=1s",
      views: "8.2K",
      likes: "900",
      duration: "8:42"
    },
    {
      id: 3,
      title: "I Made A Cap That Doesn't Allows To Touch Your Face( safety for corona virus)",
      thumbnail: "https://img.youtube.com/vi/f1_TyxgocZI/hqdefault.jpg",
      url: "https://www.youtube.com/watch?v=f1_TyxgocZI",
      views: "15K",
      likes: "1.5K",
      duration: "12:18"
    },
    {
      id: 4,
      title: "Make your own IoT Based soil moisture sensor with arduino!!!",
      thumbnail: "https://img.youtube.com/vi/NKY-yCzh5bQ/hqdefault.jpg",
      url: "https://www.youtube.com/watch?v=NKY-yCzh5bQ&t=1s",
      views: "6.3K",
      likes: "750",
      duration: "9:36"
    }
  ];

  return (
    <section id="youtube" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-cyber-grid-size opacity-10 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="neon-text glitch-text" data-text="YOUTUBE">YOUTUBE</span>
            <span className="neon-magenta glitch-text" data-text=" CHANNEL"> CHANNEL</span>
          </h2>
          
          <p className="text-center font-mono text-gray-400 mb-12 max-w-2xl mx-auto glitch-text-subtle">
            Sharing knowledge and insights about electronics, embedded systems, and future tech
          </p>
          
          <div className="holo-panel mb-12">
            <div className="flex flex-wrap items-center gap-8">
              <div className="relative w-24 h-24 rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-cyber-blue/30 animate-pulse"></div>
               <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-cyber-blue shadow-md shrink-0">
  <img 
    src="/src/components/images/loydytedited.jpg" 
    alt="Channel Avatar"
    className="w-full h-full object-cover"
    loading="lazy"
    onError={(e) => {
      e.currentTarget.src = '/fallback-avatar.png'; // Add a fallback image in public folder if needed
    }}
  />
</div>

              </div>
              
              <div>
                <h3 className="font-orbitron text-xl font-bold mb-2 neon-text">Loyd Lobo</h3>
                <p className="font-mono text-sm text-gray-400 mb-2">@BuiltByLoyd</p>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <Users className="text-cyber-blue" size={18} />
                    <span className="font-mono text-sm">125K Subscribers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Play className="text-cyber-magenta" size={18} />
                    <span className="font-mono text-sm">50+ Videos</span>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://www.youtube.com/@BuiltByLoyd" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="ml-auto bg-cyber-red hover:bg-cyber-red/80 text-white px-6 py-2 rounded font-mono text-sm transition-colors flex items-center gap-2"
              >
                Subscribe
                <Play size={16} />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <motion.a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative block"
              >
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-mono">
                    {video.duration}
                  </div>
                </div>
                
                <div className="mt-4">
                  <h4 className="font-orbitron text-lg mb-2 group-hover:text-cyber-blue transition-colors">
                    {video.title}
                  </h4>
                  
                  <div className="flex items-center gap-4 text-sm font-mono text-gray-400">
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      {video.views} views
                    </div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp size={14} />
                      {video.likes}
                    </div>
                  </div>
                </div>
                
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyber-blue rounded-lg transition-all duration-300 pointer-events-none"></div>
              </motion.a>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://www.youtube.com/@BuiltByLoyd" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-cyber-blue hover:text-cyber-blue/80 transition-colors"
            >
              View More Videos
              <Play size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default YouTubeChannel;
