import React, { useState } from 'react';

const ButtonAnimation = () => {
    
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      style={{
        width: '200px',
        height: '65px',
        background: isHovered 
          ? 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)' 
          : 'linear-gradient(135deg, #1e1e2e 0%, #2d2d44 100%)',
        border: 'none',
        borderRadius: '16px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        perspective: '1000px',
        transition: 'all 0.4s ease',
        boxShadow: isHovered 
          ? '0 10px 25px -5px rgba(168, 85, 247, 0.4)' 
          : '0 4px 12px rgba(0, 0, 0, 0.3)',
      }}
      className='active:scale-95'
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '800',
          fontSize: '1.3rem',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          backfaceVisibility: 'hidden',
          transformOrigin: 'center center',
          color: '#ffffff',
          opacity: isHovered ? 0 : 1,
          transform: isHovered 
            ? 'rotateX(-90deg) translateZ(-20px)' 
            : 'rotateX(0deg) translateZ(0px)',
        }}
      >
         Text
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '800',
          fontSize: '1.3rem',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          backfaceVisibility: 'hidden',
          transformOrigin: 'center center',
          color: '#ffd700',
          opacity: isHovered ? 1 : 0,
          transform: isHovered 
            ? 'rotateX(0deg) translateZ(0px)' 
            : 'rotateX(90deg) translateZ(-20px)',
        }}
      >
        Flipped Text
      </div>
    </button>
  );
};

export default ButtonAnimation;