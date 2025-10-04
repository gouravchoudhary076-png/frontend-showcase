import React from 'react';
import {
  Cloud,
  Layers,
  BarChart3,
  Users,
  Star,
  Globe,
  Handshake,
  CheckCircle,
} from 'lucide-react';

// Utility function for image placeholders
const PlaceholderImage = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    className={className}
    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/dddddd/333333?text=Consulting+Image'; }}
  />
);

// Helper for Section 2 points
const Point = ({ position, icon: Icon, text, color }) => {
  let style = '';
  let iconColor = 'text-green-500';

  switch (position) {
    case 'top-left':
      style = 'absolute top-0 left-0 md:-translate-x-full md:-translate-y-1/2 text-left';
      break;
    case 'top-right':
      style = 'absolute top-0 right-0 md:translate-x-full md:-translate-y-1/2 text-right';
      break;
    case 'bottom-left':
      style = 'absolute bottom-0 left-0 md:-translate-x-full md:translate-y-1/2 text-left';
      break;
    case 'bottom-right':
      style = 'absolute bottom-0 right-0 md:translate-x-full md:translate-y-1/2 text-right';
      break;
    case 'mid-left':
      style = 'absolute left-0 top-1/2 -translate-y-1/2 md:-translate-x-1/2 text-left';
      break;
    case 'mid-right':
      style = 'absolute right-0 top-1/2 -translate-y-1/2 md:translate-x-1/2 text-right';
      break;
    default:
        style = '';
  }

  if (color === 'red') iconColor = 'text-red-500';
  if (color === 'blue') iconColor = 'text-blue-500';

  return (
    <div className={`p-4 hidden md:block w-40 ${style} transition duration-500 hover:scale-105`}>
      <div className={`flex flex-col items-center ${position.includes('left') ? 'md:items-end' : 'md:items-start'}`}>
        <Icon className={`h-8 w-8 ${iconColor}`} />
        <p className={`mt-2 text-xs font-semibold text-gray-700 text-center ${position.includes('left') ? 'md:text-right' : 'md:text-left'}`}>
          {text}
        </p>
      </div>
    </div>
  );
};

// 1. Hero Banner Section
const HeroSection = () => (
  <section id="hero" className="pt-8 lg:pt-16">
    <h2 className="sr-only">Salesforce Consulting Hero Banner</h2>
    <div className="min-h-[400px] bg-gradient-to-r from-cyan-500 to-blue-600 lg:flex items-center rounded-b-xl shadow-xl overflow-hidden">
      {/* Left Side: Text and Button */}
      <div className="lg:w-1/2 p-10 md:p-16 text-white">
        <span className="text-sm font-semibold uppercase tracking-widest text-white/80">Expert Solutions</span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-6">
          Salesforce Consulting
        </h1>
        <button className="bg-white text-cyan-700 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 hover:bg-gray-100 uppercase text-sm tracking-wider">
          GET STARTED
        </button>
      </div>
      {/* Right Side: Image */}
      <div className="lg:w-1/2">
        <PlaceholderImage
          src="https://placehold.co/600x400/00bcd4/ffffff?text=Team+working+on+Salesforce"
          alt="Team working on Salesforce"
          className="w-full h-full object-cover transform scale-105"
        />
      </div>
    </div>
  </section>
);

// 2. Why Choose Us Section
const WhyChooseUsSection = () => (
  <section id="why-choose-us" className="py-16 md:py-24 bg-white">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
        Your Key Advantages
      </h2>
      <div className="relative flex justify-center items-center">
        {/* Central Image and Text */}
        <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full bg-blue-100 shadow-2xl flex items-center justify-center overflow-hidden">
          <PlaceholderImage
            src="https://placehold.co/256x256/add8e6/000000?text=Consultants"
            alt="Consultants working"
            className="w-full h-full object-cover opacity-90"
          />
        </div>

        {/* Surrounding Points (Simulated positioning) */}
        <Point position="top-left" icon={Star} text="24/7 Dedicated Project Support" color="green" />
        <Point position="top-right" icon={Handshake} text="Custom Solution & Implementation" color="green" />
        <Point position="bottom-left" icon={Layers} text="10+ Years of Experience" color="red" />
        <Point position="bottom-right" icon={Globe} text="Global Delivery Model" color="red" />
        <Point position="mid-left" icon={CheckCircle} text="Certified & Experienced Professionals" color="blue" />
        <Point position="mid-right" icon={BarChart3} text="Proven Track Record" color="blue" />
      </div>
    </div>
  </section>
);

// Main component combining the first two sections
const PartA_HeroAndAdvantages = () => (
  <div className="min-h-screen bg-white font-[Inter]">
    
    
  </div>
);

export default PartA_HeroAndAdvantages;
