import React from 'react';
import { Rocket, Building, Building2, Warehouse, Landmark } from 'lucide-react';

// Data for the tech access points
const accessPoints = [
  { icon: <Rocket className="w-8 h-8 text-sky-600" />, label: "Startups" },
  { icon: <Building className="w-8 h-8 text-sky-600" />, label: "Small Scale Enterprises" },
  { icon: <Building2 className="w-8 h-8 text-sky-600" />, label: "Medium Scale Enterprises" },
  { icon: <Warehouse className="w-8 h-8 text-sky-600" />, label: "Large Scale Enterprises" },
  { icon: <Landmark className="w-8 h-8 text-sky-600" />, label: "Fortune 500 Companies" },
];

const CtaSection = () => {
  return (
    <div className="bg-gray-50">
      {/* "Let's Connect" CTA Bar */}
      <div className="bg-teal-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-0">
            Your search for the best technology partners end here! <span className="font-bold">Let's Connect...</span>
          </h2>
          <button className="bg-gray-800 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-black transition-colors duration-300 whitespace-nowrap">
            Connect With Our Experts
          </button>
        </div>
      </div>

      {/* "Access Technology" Section */}
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Text Content */}
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 leading-tight">
              We Believe in No Restriction to <span className="text-sky-600">Access Technology</span>
            </h2>
            <div className="mt-6 text-lg text-gray-600 space-y-5">
              <p>
                We aim to reimagine the future where technology is a part of our daily lives, and everyone can have access to implementing tech for their business. The size of your business should never be a restricting factor when it comes to being future-ready.
              </p>
              <p>
                Our goal is to create data-oriented analytical businesses with low to almost no scope for random errors and decision-making.
              </p>
            </div>
          </div>

          {/* Right Side: Image with Icon Grid */}
          <div className="relative h-[650px]">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c7da?q=80&w=1887&auto=format=fit=crop" 
              alt="Business Technology Team"
              className="rounded-lg shadow-2xl w-full h-full object-cover"
            />
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-5 gap-y-4 p-4">
              {accessPoints.map((point, index) => (
                <div 
                  key={point.label} 
                  className={`bg-white/90 backdrop-blur-sm rounded-lg shadow-xl p-4 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-transform duration-300
                    ${index === 0 ? 'col-start-1 row-start-1' : ''}
                    ${index === 1 ? 'col-start-2 row-start-2' : ''}
                    ${index === 2 ? 'col-start-1 row-start-3' : ''}
                    ${index === 3 ? 'col-start-2 row-start-4' : ''}
                    ${index === 4 ? 'col-start-1 row-start-5' : ''}
                  `}
                >
                  {point.icon}
                  <p className="mt-2 text-sm font-semibold text-gray-800">{point.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtaSection;


