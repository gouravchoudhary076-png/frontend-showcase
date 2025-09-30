"use client";

import React from 'react';

export default function HeroSection() {
    return (
        <>
            {/* 1. Hero Section */}
            <section className="bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                            Business Intelligence <span className="text-blue-600">& Data Analytics</span>
                        </h1>
                        <p className="mt-6 text-lg text-gray-600">
                            Harness the power of your data. We deliver actionable insights that drive growth, efficiency, and innovation.
                        </p>
                        <button className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105">
                            Get In Touch
                        </button>
                    </div>
                    <div>
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop" alt="Data Analytics Dashboard" className="rounded-lg shadow-2xl" />
                    </div>
                </div>
            </section>

            {/* 2. Data Visualization Section */}
            <section className="py-20 lg:py-24">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <img src="https://canopusinfosystems.com/wp-content/uploads/2023/06/data-analytics.gif" alt="Data Visualization GIF" className="rounded-lg shadow-xl" />
                    </div>
                     <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Data Visualization, Insights & <span className="text-green-600">Data Analytics</span>
                        </h2>
                        <p className="mt-4 text-gray-600">
                            We transform complex datasets into clear, intuitive visualizations. Our analytics services uncover hidden patterns and opportunities, enabling you to make smarter, data-driven decisions that propel your business forward.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
