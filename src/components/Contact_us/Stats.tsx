"use client";
import React from 'react';
import { Award, Users, GitCompareArrows, Clock } from 'lucide-react';

const stats = [
  { icon: <GitCompareArrows size={40} className="text-indigo-500" />, value: "2000+", label: "Modules Successfully Accomplished" },
  { icon: <Clock size={40} className="text-indigo-500" />, value: "100%", label: "Client-First Approach" },
  { icon: <Users size={40} className="text-indigo-500" />, value: "400+", label: "Satisfied Clients" },
  { icon: <Award size={40} className="text-indigo-500" />, value: "99.9%", label: "Guaranteed On-Time Delivery" },
];

export default function StatsSection() {
  return (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800">Experience Assured ROI with Canopus Infosystems</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white border border-gray-100 p-8 rounded-xl transform hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl">
              {stat.icon}
              <p className="text-4xl font-bold mt-4 text-gray-800">{stat.value}</p>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
