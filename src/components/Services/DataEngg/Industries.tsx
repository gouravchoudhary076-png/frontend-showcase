import React from 'react';

// Utility function for image placeholders
const PlaceholderImage = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    className={className}
    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/dddddd/333333?text=Consulting+Image'; }}
  />
);

// --- Data for Components ---
const industryData = [
  { title: 'FinTech', url: 'https://placehold.co/400x200/cccccc/333333?text=FinTech' },
  { title: 'Education', url: 'https://placehold.co/400x200/cccccc/333333?text=Education' },
  { title: 'Telecom', url: 'https://placehold.co/400x200/cccccc/333333?text=Telecom' },
  { title: 'Retail', url: 'https://placehold.co/400x200/cccccc/333333?text=Retail' },
  { title: 'Professional Services', url: 'https://placehold.co/400x200/cccccc/333333?text=Services' },
  { title: 'Communication', url: 'https://placehold.co/400x200/cccccc/333333?text=Communication' },
  { title: 'Manufacturing', url: 'https://placehold.co/400x200/cccccc/333333?text=Manufacturing' },
  { title: 'Media', url: 'https://placehold.co/400x200/cccccc/333333?text=Media' },
];

// 7. Industries Section
const IndustriesSection = () => (
  <section id="industries" className="py-16 md:py-24 bg-gray-50">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-12">
        Industries <span className="text-green-500">We Have Been Helping</span>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {industryData.map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-xl shadow-lg group transition duration-300 hover:shadow-2xl"
          >
            <PlaceholderImage
              src={item.url}
              alt={item.title}
              className="w-full h-32 object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-4">
              <p className="text-white text-lg font-semibold">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 8. Final CTA Section
const FinalCTA = () => (
  <section id="final-cta" className="bg-green-600 py-12">
    <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left">
      <p className="text-2xl font-bold text-white mb-6 lg:mb-0">
        Let ZennoSquad assess where you are in your <span className="underline">Salesforce journey</span>
      </p>
      <button className="bg-white text-green-600 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 hover:bg-gray-100 uppercase text-sm tracking-wider">
        LET'S CONTACT
      </button>
    </div>
  </section>
);

// Main component combining the seventh and eighth sections
const PartD_IndustriesAndFinalCTA = () => (
  <div className="min-h-screen bg-white font-[Inter]">
   
  </div>
);

export default PartD_IndustriesAndFinalCTA;
