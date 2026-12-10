import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Loading: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing neural interface...');
  const [playedSound, setPlayedSound] = useState(false);

  useEffect(() => {
    const statusMessages = [
      'Initializing neural interface...',
      'Scanning code patterns...',
      'Rendering holographic displays...',
      'Calibrating cybernetic systems...',
      'Establishing quantum link...',
      'System boot complete'
    ];

    const interval = setInterval(() => {
      setProgress(prevProgress => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          return 100;
        }

        const newProgress = prevProgress + Math.random() * 5;
        const messageIndex = Math.floor((newProgress / 100) * (statusMessages.length - 1));
        setStatusText(statusMessages[messageIndex]);

        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100 && !playedSound) {
      const audio = new Audio('/welcome.mp3'); // Place welcome.mp3 in public folder
      audio.play();
      setPlayedSound(true);
    }
  }, [progress, playedSound]);

  return (
    <div className="fixed inset-0 bg-cyber-black flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-6"
      >
        <h1 className="font-orbitron text-4xl font-bold text-center mb-8 neon-text">
          SYSTEM BOOT
        </h1>

        <div className="relative h-2 bg-cyber-dark rounded-full overflow-hidden mb-4">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-cyber-blue"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        <div className="flex justify-between items-center">
          <p className="text-cyber-blue text-sm">{statusText}</p>
          <p className="font-mono text-cyber-blue">{Math.round(progress)}%</p>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="w-20 h-20 relative">
            <div className="absolute inset-0 border-4 border-t-cyber-blue border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            <div
              className="absolute inset-2 border-4 border-r-cyber-magenta border-t-transparent border-b-transparent border-l-transparent rounded-full animate-spin"
              style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
            ></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Loading;
