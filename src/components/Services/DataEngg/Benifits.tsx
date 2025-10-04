"use client";
import React, { useState } from 'react';
import {
  Star,
  Globe,
  Handshake,
  CheckCircle,
} from 'lucide-react';

// --- Data for Components ---
const benefitData = [
  { icon: Star, title: 'Salesforce Expertise', description: 'Deep knowledge across all clouds and platforms.' },
  { icon: Handshake, title: 'Proven Record', description: 'Track record of successful digital transformations.' },
  { icon: CheckCircle, title: 'Certified Experts', description: 'Team of highly certified and experienced consultants.' },
  { icon: Globe, title: 'Global Delivery Model', description: 'Flexible models for worldwide coverage.' },
];

// 5. Why Canopus for Salesforce Section
const WhyCanopusSection = () => (
  <section id="why-canopus" className="py-16 md:py-24 bg-white">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-12">
        Why ZennoSquad for Salesforce?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefitData.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-xl shadow-md transition duration-300 hover:shadow-xl hover:scale-[1.02] border-t-4 border-cyan-500"
          >
            <item.icon className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 6. Approach Section (With Egg Reveal logic)
const ApproachSection = () => {
  const steps = [
    "Plan",
    "Analyze, Design & Build",
    "Validate & Deploy",
    "Ensure Ongoing Success",
  ];

  const [cracked, setCracked] = useState(Array(steps.length).fill(false));

  const handleCrack = (index) => {
    if (!cracked[index]) {
      const newCracked = [...cracked];
      newCracked[index] = true;
      setCracked(newCracked);
    }
  };

  return (
    <section id="approach" className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-yellow-50 to-yellow-100">
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-16">
          Approach to Salesforce Implementation
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative w-28 h-36 flex flex-col items-center transition duration-300 hover:scale-105 cursor-pointer"
              onClick={() => handleCrack(i)}
            >
              {/* Egg State (Uncracked) */}
              {!cracked[i] && (
                <div className="w-20 h-28 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-500">
                  <span className="text-5xl">🥚</span>
                </div>
              )}

              {/* Cracked State (Revealed Step) */}
              {cracked[i] && (
                <div
                  className="w-28 h-36 flex flex-col items-center justify-center bg-yellow-100 rounded-xl shadow-inner border-2 border-yellow-300"
                  // Simple animation simulation via style
                  style={{ animation: 'fadeIn 0.6s ease-out forwards' }}
                >
                  <div className="text-center text-gray-800 font-bold px-2 text-sm">
                    {step}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-gray-500 text-sm">
          Click on each egg to reveal the step
        </p>
      </div>
      {/* Custom style block for the simple reveal animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.5) rotate(-15deg); }
            to { opacity: 1; transform: scale(1) rotate(0deg); }
          }
        `}
      </style>
    </section>
  );
};

// Main component combining the fifth and sixth sections
const PartC_BenefitsAndApproach = () => (
  <div className="min-h-screen bg-white font-[Inter]">
    <WhyCanopusSection />
    <ApproachSection />
  </div>
);

export default PartC_BenefitsAndApproach;
