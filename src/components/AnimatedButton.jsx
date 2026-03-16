'use client';

import { useState } from 'react';

export default function AnimatedButton({ children, onClick, variant = 'primary', size = 'md', className = '' }) {
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = 'font-semibold rounded-lg transition-all duration-300 transform';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl',
    secondary: 'bg-white text-gray-900 border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600',
    outline: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-blue-600',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${isHovered ? 'scale-105' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
