import React from 'react';

// Data for the industry cards including descriptions
const industries = [
  { name: 'Energy', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1740&auto=format=fit=crop', description: 'Powering the future with sustainable and efficient energy technology solutions.' },
  { name: 'Automation', image: 'https://images.unsplash.com/photo-1679975217112-5813f8b39369?q=80&w=1740&auto=format=fit', description: 'Enhancing productivity and efficiency through intelligent automation and robotics.' },
  { name: 'Aviation and Defense', image: 'https://images.unsplash.com/photo-1544012579-26b6abc3d9e2?q=80&w=1740&auto=format=fit', description: 'Providing secure, reliable, and cutting-edge solutions for aerospace and defense sectors.' },
  { name: 'Banking and FinTech', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1740&auto=format=fit', description: 'Transforming financial services with secure, innovative, and compliant technology.' },
  { name: 'E-Commerce, and Retail', image: 'https://images.unsplash.com/photo-1585848943734-33d309e376f9?q=80&w=1740&auto=format=fit', description: 'Creating seamless and engaging online shopping experiences to boost sales.' },
  { name: 'Agri-Tech', image: 'https://images.unsplash.com/photo-1586798276921-2a815a5a6539?q=80&w=1740&auto=format=fit', description: 'Revolutionizing agriculture with data-driven insights and smart farming technology.' },
  { name: 'Hospitality and Travel', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1740&auto=format=fit', description: 'Enhancing guest experiences and streamlining operations for hotels and travel agencies.' },
  { name: 'Life Sciences & HealthTech', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1740&auto=format=fit', description: 'Driving innovation in healthcare with advanced analytics, diagnostics, and patient care solutions.' },
  { name: 'Logistics', image: 'https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?q=80&w=1740&auto=format=fit', description: 'Optimizing supply chains with real-time tracking, predictive analytics, and smart logistics.' },
  { name: 'Manufacturing', image: 'https://images.unsplash.com/photo-1567942712680-87428a3a315e?q=80&w=1740&auto=format=fit', description: 'Fasten up your production units and avoid unexpected machine failures and downtime with advanced image detection solutions.' },
  { name: 'Public Sector', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1740&auto=format=fit', description: 'Helping governments and public sector organizations to ease up data management and digital transformation.' },
  { name: 'Telecom', image: 'https://images.unsplash.com/photo-1512428287932-a25e0a969b19?q=80&w=1740&auto=format=fit', description: 'Building the future of communication with robust infrastructure and next-gen network solutions.' },
];


const IntroSection = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      {/* Text Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 leading-tight">
          We Understand Your Industrial Needs and Can Help You Face Your Most Unique Challenges
        </h2>
        <div className="mt-6 max-w-4xl mx-auto text-lg text-gray-600 space-y-5">
          <p>
            Every industry is different, and so are the challenges faced by them. At Canopus Infosystems, our professionals have an in-depth understanding of software development and data analytics across industries and ensure you solve even the most unexpected and challenging situations.
          </p>
          <p>
            This gives you a choice between an IT Vendor who knows tech or a technology partner who can help you speed up growth. Our expertise combined with 15+ years of experience in Data Analytics and BI across industries can help you be future ready.
          </p>
        </div>
      </div>

      {/* Industries Grid Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry) => (
            <div key={industry.name} className="group relative rounded-xl overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
              <div className="relative h-56">
                <img src={industry.image} alt={industry.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="text-xl font-bold">{industry.name}</h3>
                <p className="text-sm mt-1 opacity-90">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntroSection;


