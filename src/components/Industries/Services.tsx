"use client";
import React from 'react';
import { Users, ServerCog, Network } from 'lucide-react';

// Data for the service offerings with descriptions
// Store the component reference itself, not the rendered JSX element
const services = [
  { 
    icon: Users, 
    title: "Hire a Dedicated Developer",
    description: "Access top-tier talent and build a team that aligns perfectly with your project goals and company culture."
  },
  { 
    icon: ServerCog, 
    title: "Get your own Production/Maintenance Team",
    description: "Ensure your applications run smoothly with a dedicated team for ongoing support, updates, and maintenance."
  },
  { 
    icon: Network, 
    title: "Outsource Your Project Requirements",
    description: "From concept to deployment, hand over your project to our experts and focus on your core business." 
  },
];

const ExtraServices = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-cyan-50 to-sky-100 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">
          And Not Just That,
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          You Now Don't Have to Go Anywhere Else for Any of Your Project Needs!
        </p>
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const IconComponent = service.icon; // Get the component from the data
            return (
              <div 
                key={index} 
                className="group bg-white rounded-xl shadow-lg p-8 text-center transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mx-auto bg-sky-100 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-sky-200 group-hover:scale-110">
                  {/* Render the icon component with its props here */}
                  <IconComponent className="w-10 h-10 text-sky-700" />
                </div>
                <h3 className="mt-8 text-xl font-semibold text-gray-800">
                  {service.title}
                </h3>
                <p className="mt-4 text-gray-500 h-20 opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExtraServices;

