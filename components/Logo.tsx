
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showText = true }) => {
  const sizes = {
    sm: { icon: 'w-6 h-6', text: 'text-lg' },
    md: { icon: 'w-10 h-10', text: 'text-2xl' },
    lg: { icon: 'w-16 h-16', text: 'text-4xl' }
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${sizes[size].icon} relative flex-shrink-0`}>
        {/* Ícone Estilizado: Dois elos formando um W abstrato */}
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
          <path 
            d="M12 10C12 10 6 10 6 16C6 22 12 22 12 22L28 10C28 10 34 10 34 16C34 22 28 22 28 22" 
            stroke="url(#logo-grad)" 
            strokeWidth="6" 
            strokeLinecap="round"
          />
          <path 
            d="M12 28C12 28 6 28 6 34C6 40 12 40 12 40L28 28C28 28 34 28 34 34C34 40 28 40 28 40" 
            stroke="url(#logo-grad)" 
            strokeWidth="6" 
            strokeLinecap="round" 
            opacity="0.5"
          />
          <defs>
            <linearGradient id="logo-grad" x1="6" y1="10" x2="34" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2563eb" />
              <stop offset="1" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {showText && (
        <span className={`${sizes[size].text} font-black tracking-tighter text-gray-900`}>
          Work<span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Link</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
