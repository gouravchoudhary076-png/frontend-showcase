"use client";

import React from 'react';

export default function CallToActionSection() {
    return (
        <section className="bg-lime-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col md:flex-row justify-between items-center text-white">
                <p className="text-center md:text-left mb-6 md:mb-0 text-base md:text-lg">
                    Please email us at <a href="mailto:sales@canopusinfosystems.com" className="font-bold underline hover:text-gray-200">sales@canopusinfosystems.com</a> for your custom software development needs, software, data science/ML consultancy and platform implementation.
                </p>
                <a 
                    href="#" 
                    className="bg-black text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105 flex-shrink-0"
                >
                    Let's Connect
                </a>
            </div>
        </section>
    );
}

