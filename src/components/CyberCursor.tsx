import React, { useEffect, useState } from 'react';

const CyberCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const updateCursorType = () => {
      const hoveredElement = document.elementFromPoint(position.x, position.y);
      const computedStyle = hoveredElement ? getComputedStyle(hoveredElement) : null;
      setIsPointer(computedStyle?.cursor === 'pointer');
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mousemove', updateCursorType);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mousemove', updateCursorType);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [position.x, position.y]);

  // Hide original cursor
  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  if (isHidden) return null;

  return (
    <>
      {/* Main cursor ring */}
      <div
        className="fixed pointer-events-none z-[999] rounded-full mix-blend-screen transition-all duration-200"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`w-5 h-5 rounded-full border-2 border-cyber-blue transition-all duration-200 ${
            isPointer ? 'w-8 h-8 bg-cyber-blue/20' : 'bg-transparent'
          }`}
        ></div>
      </div>

      {/* Tracer dot */}
      <div
        className="fixed pointer-events-none z-[998] w-2 h-2 rounded-full bg-cyber-blue/50 mix-blend-screen"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.1s, opacity 0.5s',
          transitionTimingFunction: 'cubic-bezier(0.33, 1, 0.68, 1)',
        }}
      ></div>
    </>
  );
};

export default CyberCursor;
