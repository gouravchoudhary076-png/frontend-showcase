"use client";

import React from 'react';

export default function CtaBanner() {
    return (
        <section className="bg-lime-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center text-white">
                <p className="text-center md:text-left text-lg md:text-xl font-medium mb-4 md:mb-0">
                    Wherever you are at your Data Strategy - BI & Data Analytics experts at Canopus Infosystems Comes to Rescue
                </p>
                <a href="#" className="bg-black text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105 flex-shrink-0">
                    Get A Free Quote
                </a>
            </div>
        </section>
    );
}
