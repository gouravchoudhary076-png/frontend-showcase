import React from 'react';

// --- TYPE DEFINITIONS for our component props ---

interface FeatureHighlightProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// --- FONT IMPORT (Recommended) ---
// Add the 'Poppins' font to your project by including in <head> of index.html:
/*
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
*/

// --- COMPONENT 1: The Main Container (QualitySection.tsx) ---

const QualitySection: React.FC = () => {

  const features: FeatureHighlightProps[] = [
    { icon: <GrowthIcon />, title: 'Growth', description: 'dasdassdn hsesse unaleiable aou lowereru oco anru oom aou wsesmi. com' },
    { icon: <ExcellenceIcon />, title: 'Excellence', description: 'aou Hktneso ie aou nesu naoe. com qult lily laroi os qu olily' },
    { icon: <PrecisionIcon />, title: 'Precision', description: 'rou rsi eu ba iur aed aou F ucs ncoie aate n anbli Des mi' },
  ];

  return (
    <section 
      className="relative font-['Poppins',_sans-serif] bg-[#FAFAFA] overflow-hidden pt-40"
    >
      {/* Background radial gradient for lighting effect */}
      <div 
        className="absolute top-0 left-0 w-full h-full" 
        style={{ background: 'radial-gradient(circle at top left, rgba(255,255,255,0.7), transparent 50%)' }}
      ></div>

      <div className="relative container mx-auto max-w-7xl px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center ">
          
          {/* Left Column */}
          <div className="lg:col-span-3">

            <h1 className="text-4xl md:text-5xl font-bold text-[#005058] leading-tight mb-5">
              Delivering Quality, Consistency & Innovation
            </h1>

            <p className="text-[#5A6F75] text-lg mb-12 max-w-2xl">
              Our centited experts leverage advanced I f solutions to help your businen, grog exponentiuty, make informed decisions, and outperform competition.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
              {features.map((feature) => (
                <FeatureHighlight key={feature.title} {...feature} />
              ))}
            </div>
            
            <CtaButton>Get in Touch</CtaButton>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <TrophyImage />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- COMPONENT 2: FeatureHighlight.tsx ---

const FeatureHighlight: React.FC<FeatureHighlightProps> = ({ icon, title, description }) => (
  <div className="flex items-start space-x-3">
    <div className="text-[#005058] flex-shrink-0 mt-1">{icon}</div>
    <div>
      <h3 className="font-bold text-[#2d3748] text-lg mb-1">{title}</h3>
      <p className="text-[#718096] text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

// --- COMPONENT 3: CtaButton.tsx ---

const CtaButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <button className="bg-[#005058] text-white font-bold py-3 px-8 rounded-md hover:bg-[#003e44] transition-all duration-300 shadow-xl shadow-[#005058]/20 hover:shadow-lg hover:shadow-[#003e44]/30 transform hover:-translate-y-0.5">
    {children}
  </button>
);

// --- COMPONENT 4: TrophyImage.tsx ---

const TrophyImage: React.FC = () => (
  <div className="w-full max-w-xs sm:max-w-sm mx-auto">
     <img
      src="/trophy2.png"
      alt="Golden Trophy Award"
      className="w-full h-auto object-contain drop-shadow-2xl"
    />
  </div>
);

// --- SVG Icon Components ---

const GrowthIcon: React.FC = () => <svg height="36" width="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>;
const ExcellenceIcon: React.FC = () => <svg height="36" width="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 12a3 3 0 100-6 3 3 0 000 6z"/></svg>;
const PrecisionIcon: React.FC = () => <svg height="36" width="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;

export default QualitySection;
