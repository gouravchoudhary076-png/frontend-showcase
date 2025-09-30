"use client";

import React from 'react';

export default function HeroSection() {
  return (
    <section className="relative h-[450px] flex items-center justify-center text-center">
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 via-teal-900/20 to-transparent z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1581092580433-c1c28c89a7c4?q=80&w=2940&auto-format&fit=crop" 
        alt="A bright, modern office with plants" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-20 text-white px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight [text-shadow:0_2px_4px_rgba(0,0,0,0.3)]">
          Grow Your Career With Us
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]">
          Be part of a team that values innovation, fosters growth, and makes a difference.
        </p>
      </div>
    </section>
  );
}
