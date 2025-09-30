"use client";
import React from 'react';
import { Phone, MapPin } from 'lucide-react';

export default function LocationsSection() {
  return (
    <div className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Visit Our Offices</h2>
        <p className="text-lg text-gray-600 mb-12">We are global. Find us at our locations below.</p>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white border border-gray-100 p-8 rounded-lg text-left transition-shadow hover:shadow-lg">
            <h3 className="text-xl font-bold flex items-center gap-3"><MapPin className="text-indigo-500" /> INDIA</h3>
            <p className="mt-4 text-gray-600">203, 2nd Floor, Princes’ Business Skypark, A.B. Road, Indore</p>
            <p className="mt-2 text-gray-600">Anna Salai, Chennai</p>
            <p className="mt-4 font-semibold flex items-center gap-3 text-gray-700"><Phone size={18} /> +91 7777889140</p>
          </div>
          <div className="bg-white border border-gray-100 p-8 rounded-lg text-left transition-shadow hover:shadow-lg">
            <h3 className="text-xl font-bold flex items-center gap-3"><MapPin className="text-indigo-500" /> NORTH AMERICA</h3>
            <p className="mt-4 text-gray-600">100 King Street West, Toronto, CANADA</p>
            <p className="mt-4 font-semibold flex items-center gap-3 text-gray-700"><Phone size={18} /> +1 647-700-7748</p>
          </div>
          <div className="bg-white border border-gray-100 p-8 rounded-lg text-left transition-shadow hover:shadow-lg">
            <h3 className="text-xl font-bold flex items-center gap-3"><MapPin className="text-indigo-500" /> SOUTH AMERICA</h3>
            <p className="mt-4 text-gray-600">Apoquindo, Las Condes, Santiago, CHILE</p>
            <p className="mt-4 font-semibold flex items-center gap-3 text-gray-700"><Phone size={18} /> +569 98949360</p>
          </div>
        </div>
      </div>
    </div>
  );
}
