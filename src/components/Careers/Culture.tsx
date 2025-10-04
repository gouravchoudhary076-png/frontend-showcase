"use client";

import React from 'react';
import { Leaf, Users, Zap, HeartHandshake } from 'lucide-react';

// Component for Culture/Values cards
const CultureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) => (
  <div className="bg-white p-8 rounded-lg text-center border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="inline-block p-4 bg-emerald-100 rounded-full mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <p className="mt-2 text-gray-600">{description}</p>
  </div>
);

export default function CultureSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800">Why You'll Love Working Here</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            We're committed to creating an environment where our team can thrive both personally and professionally.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <CultureCard 
            icon={<Leaf size={28} className="text-emerald-600" />}
            title="Growth & Learning"
            description="We invest in your development with continuous training, workshops, and mentorship programs."
          />
          <CultureCard 
            icon={<Users size={28} className="text-emerald-600" />}
            title="Collaborative Spirit"
            description="Work alongside talented and passionate colleagues who support and inspire each other."
          />
          <CultureCard 
            icon={<Zap size={28} className="text-emerald-600" />}
            title="Meaningful Impact"
            description="Contribute to projects that solve real-world problems and drive technological innovation."
          />
           <CultureCard 
            icon={<HeartHandshake size={28} className="text-emerald-600" />}
            title="Work-Life Balance"
            description="We value your well-being with flexible hours, remote options, and generous paid time off."
          />
        </div>
      </div>
    </section>
  );
}
