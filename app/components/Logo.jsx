import React from 'react';

const Logo = ({ className = "w-8 h-8", color = "#086c8c", gradient = false }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 50" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {gradient ? (
          <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        ) : (
          <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#086c8c" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        )}
        <mask id="cloud-swoosh-mask">
          <rect x="0" y="0" width="100" height="50" fill="white" />
        
          <path 
            d="M 30 43 C 45 35, 60 22, 73 22 C 60 23, 44 38, 30 43 Z" 
            fill="black" 
          />
        </mask>
      </defs>

      <path 
        d="M 31 43.5 
           C 25.5 43.5, 20.8 38.8, 20.8 33 
           C 20.8 28.5, 23.6 24.6, 27.8 23.1 
           C 29.5 14.5, 37.1 8, 46.2 8 
           C 54.3 8, 61.2 13.2, 63.8 20.8 
           C 65.8 19.5, 68.2 18.8, 70.8 18.8 
           C 77.4 18.8, 82.8 24.2, 82.8 30.8 
           C 82.8 37.4, 77.4 42.8, 70.8 42.8 
           L 31 42.8 Z" 
        fill={gradient ? "url(#logoGradient)" : color}
        mask="url(#cloud-swoosh-mask)" 
      />
    </svg>
  );
};

export default Logo;
