"use client";
import React from 'react';

const logos = [
    { name: 'Brandlive', logo: 'https://cdn.worldvectorlogo.com/logos/brandlive.svg' },
    { name: 'Humana', logo: 'https://cdn.worldvectorlogo.com/logos/humana-1.svg' },
    { name: 'Quantcast', logo: 'https://cdn.worldvectorlogo.com/logos/quantcast.svg' },
    { name: 'DEKRA', logo: 'https://cdn.worldvectorlogo.com/logos/dekra-1.svg' },
    { name: 'Verizon', logo: 'https://cdn.worldvectorlogo.com/logos/verizon-2015.svg' },
    { name: 'Tech Mahindra', logo: 'https://cdn.worldvectorlogo.com/logos/tech-mahindra.svg' },
];

export default function ClientLogosSection() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-800">We Have Rendered Assistance To</h2>
        <div className="relative overflow-hidden before:absolute before:left-0 before:top-0 before:w-1/4 before:h-full before:bg-gradient-to-r from-gray-50 to-transparent before:z-10 after:absolute after:right-0 after:top-0 after:w-1/4 after:h-full after:bg-gradient-to-l after:from-white to-transparent after:z-10">
          <div className="flex animate-infinite-scroll group-hover:paused">
            {logos.concat(logos).map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-1/4 md:w-1/6 mx-10 flex items-center justify-center h-16">
                <img src={logo.logo} alt={logo.name} className="max-h-10 w-auto grayscale hover:grayscale-0 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
