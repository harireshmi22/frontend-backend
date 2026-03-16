'use client';

import { useState } from 'react';

export default function FeatureCard({ icon, title, description, delay = 0 }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`text-5xl mb-6 transition-transform duration-300 ${isHovered ? 'scale-110 rotate-6' : ''}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
      <div className={`mt-6 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-300 ${isHovered ? 'w-full' : 'w-0'}`}></div>
    </div>
  );
}
