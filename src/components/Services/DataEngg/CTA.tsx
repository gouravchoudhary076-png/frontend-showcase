import React from 'react';
import {
  Cloud,
  Layers,
  BarChart3,
  Users,
  Heart,
  Lightbulb,
  Shield,
  Briefcase,
  Monitor,
  Trello,
  Settings,
  Zap,
} from 'lucide-react';

// --- Data for Components ---
const expertiseData = [
  { icon: Cloud, label: 'Sales Cloud' },
  { icon: Heart, label: 'Service Cloud' },
  { icon: Trello, label: 'Experience Cloud' },
  { icon: Lightbulb, label: 'Marketing Cloud' },
  { icon: Briefcase, label: 'Pardot' },
  { icon: Shield, label: 'Einstein Analytics' },
  { icon: Users, label: 'Tableau' },
  { icon: Settings, label: 'Mulesoft' },
  { icon: Zap, label: 'Integration' },
  { icon: Monitor, label: 'AppExchange Apps' },
  { icon: BarChart3, label: 'Custom Dev' },
  { icon: Layers, label: 'Financial Services Cloud' },
];

// 3. Salesforce Expertise Section (With Animation)
const ExpertiseSection = () => (
  <section id="expertise" className="py-16 md:py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white relative overflow-hidden">
      {/* Light Beam Effect Simulation */}
      <div className="absolute inset-0 overflow-hidden">
          <div
              className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-12"
              style={{ animation: 'slideBeam 4s linear infinite' }}
          ></div>
      </div>

    <div className="container mx-auto px-6 relative z-10 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
        Salesforce Expertise
      </h2>
      <p className="text-xl md:text-2xl mt-4 text-blue-200 mb-12">
          Our certified professionals cover every major Salesforce Cloud.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
        {expertiseData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-4 transition duration-300 transform hover:scale-110 hover:shadow-2xl rounded-xl bg-blue-700/50 backdrop-blur-sm border border-blue-600 shadow-xl"
          >
            <item.icon className="h-10 w-10 text-cyan-400 mb-3" />
            <p className="text-sm font-semibold text-white">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
    {/* Custom style for the simulated light beam animation */}
      <style>
        {`
          @keyframes slideBeam {
            0% { transform: translateX(-100%) rotate(12deg); }
            100% { transform: translateX(300%) rotate(12deg); }
          }
        `}
      </style>
  </section>
);

// 4. Data Strategy CTA Section
const DataStrategyCTA = () => (
  <section id="data-strategy-cta" className="py-12 md:py-16 bg-gray-800">
    <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left">
      <p className="text-2xl md:text-3xl font-bold text-white mb-6 lg:mb-0">
        Wherever you are at your Data Strategy - <br />
        <span className="text-green-400">Consulting from ZennoSquad Comes to Rescue</span>
      </p>
      <button className="bg-green-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 hover:bg-green-600 uppercase text-sm tracking-wider">
        GET STARTED
      </button>
    </div>
  </section>
);

// Main component combining the third and fourth sections
const PartB_ExpertiseAndCTA = () => (
  <div className="min-h-screen bg-white font-[Inter]">
    <ExpertiseSection />
    <DataStrategyCTA />
  </div>
);

export default PartB_ExpertiseAndCTA;
