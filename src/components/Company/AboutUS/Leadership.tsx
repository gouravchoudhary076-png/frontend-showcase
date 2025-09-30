"use client";

import React from 'react';

const TeamMemberCard = ({ imgSrc, name, title }) => (
    <div className="text-center p-4 rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/20 hover:-translate-y-2 cursor-pointer">
        <img 
            src={imgSrc} 
            alt={`Photo of ${name}`} 
            className="w-40 h-40 sm:w-48 sm:h-48 mx-auto rounded-full object-cover border-4 border-white shadow-lg mb-4"
        />
        <h3 className="text-lg sm:text-xl font-bold text-gray-800">{name}</h3>
        <p className="text-gray-600">{title}</p>
    </div>
);

export default function LeadershipTeamSection() {
    return (
        <section className="py-20 lg:py-24 bg-gradient-to-b from-teal-50 via-white to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-teal-500">
                        Our Leadership Team
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
                    <TeamMemberCard imgSrc="https://www.canopusinfosystems.com/wp-content/uploads/2021/08/Mustafa-1-300x300-1.jpg" name="Mustafa Kheraluwala" title="CEO & Co-founder" />
                    <TeamMemberCard imgSrc="https://www.canopusinfosystems.com/wp-content/uploads/2021/08/Gaurav-1-300x300-1.jpg" name="Gaurav Goyal" title="CTO & Co-founder" />
                    <TeamMemberCard imgSrc="https://www.canopusinfosystems.com/wp-content/uploads/2021/08/Aarti-1-300x300-1.jpg" name="Aarti Singh" title="Business Manager - USA" />
                    <TeamMemberCard imgSrc="https://www.canopusinfosystems.com/wp-content/uploads/2021/08/Aqeel-1-300x300-1.jpg" name="Aqeel Agrawal" title="VP - BI & Analytics" />
                </div>
            </div>
        </section>
    );
}

