import React from 'react';

const HeroSection = () => {
  return (
    <div 
      className="relative h-[500px] bg-cover bg-center" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="bg-sky-700/80 text-white p-8 md:p-12 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold tracking-wide">
            INDUSTRIES WE WORK WITH
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Looking for Partners who understand your business challenges?
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
