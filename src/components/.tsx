import React, { useEffect, useState } from 'react';

const NyanCatCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    window.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Hide system cursor
  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  if (isHidden) return null;

  return (
    <div
      className="fixed pointer-events-none z-[999]"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
        width: '48px',
        height: '30px',
      }}
    >
      <img
        src="https://media.tenor.com/ONeHjxkXxkkAAAAi/nyan-cat-rainbow.gif"
        alt="Nyan Cat Cursor"
        className="w-full h-full"
        draggable={false}
      />
    </div>
  );
};

export default NyanCatCursor;
