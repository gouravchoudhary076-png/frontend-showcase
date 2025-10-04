"use client";

import React from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';

interface JobCardProps {
  title: string;
  department: string;
  location: string;
  type: string;
}

// Reusable Job Card with a fresh theme
const JobCard = ({ title, department, location, type }: JobCardProps) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200/80 hover:border-emerald-500/50 hover:shadow-lg transition-all duration-300 group">
    <div className="flex justify-between items-start">
      <div>
        <span className="text-sm font-semibold text-emerald-700">{department}</span>
        <h3 className="text-xl font-bold text-gray-800 mt-1">{title}</h3>
      </div>
      <span className="text-xs font-medium bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
        {type}
      </span>
    </div>
    <div className="mt-6 border-t border-gray-100 pt-4 flex items-center gap-4 text-sm text-gray-600">
      <div className="flex items-center gap-2">
        <MapPin size={16} className="text-gray-400" />
        <span>{location}</span>
      </div>
    </div>
    <button className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:shadow-emerald-500/40 transition-all duration-300 transform group-hover:scale-105">
      Apply Now
    </button>
  </div>
);

export default function JobListingSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800">Open Positions</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Find the role that's right for you and take the next step in your career journey.
          </p>
        </div>
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="Search by role, department, or keyword..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition"
            />
          </div>
          <button className="flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition">
            <span className="font-medium text-gray-700">All Filters</span>
            <ChevronDown size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Job Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <JobCard 
            title="Senior Frontend Developer"
            department="Engineering"
            location="Remote (India)"
            type="Full-time"
          />
          <JobCard 
            title="Product Marketing Manager"
            department="Marketing"
            location="Bangalore, India"
            type="Full-time"
          />
          <JobCard 
            title="Cloud Solutions Architect"
            department="Infrastructure"
            location="Remote"
            type="Contract"
          />
        </div>
      </div>
    </section>
  );
}
