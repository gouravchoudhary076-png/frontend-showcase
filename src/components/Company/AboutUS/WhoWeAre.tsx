"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Users, Globe, Award, Shield } from 'lucide-react';

// Card component sirf isi file mein istemal hoga
const InfoCard = ({ icon, title, description }) => (
    <div className="flex flex-col items-center text-center p-4">
        <div className="flex-shrink-0 text-green-600 mb-4">{icon}</div>
        <div>
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">{description}</p>
        </div>
    </div>
);

export default function WhoWeAreSection() {
    const whoWeAreRef = useRef(null);
    const infoCardsRef = useRef(null);
    const [isWhoWeAreVisible, setIsWhoWeAreVisible] = useState(false);
    const [isInfoCardsVisible, setIsInfoCardsVisible] = useState(false);

    useEffect(() => {
        const whoWeAreObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsWhoWeAreVisible(true);
        }, { threshold: 0.2 });

        const infoCardsObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsInfoCardsVisible(true);
        }, { threshold: 0.2 });

        const currentWhoWeAreRef = whoWeAreRef.current;
        const currentInfoCardsRef = infoCardsRef.current;

        if (currentWhoWeAreRef) whoWeAreObserver.observe(currentWhoWeAreRef);
        if (currentInfoCardsRef) infoCardsObserver.observe(currentInfoCardsRef);

        return () => {
            if (currentWhoWeAreRef) whoWeAreObserver.unobserve(currentWhoWeAreRef);
            if (currentInfoCardsRef) infoCardsObserver.unobserve(currentInfoCardsRef);
        };
    }, []);
    
    const infoCardsData = [
        { icon: <Award size={40} />, title: "12+ Years of Expertise", description: "Providing cutting-edge technology solutions with an outstanding track record." },
        { icon: <Globe size={40} />, title: "Global Presence", description: "Serving clients across the United States, UK, Europe, Middle-East region and beyond." },
        { icon: <Users size={40} />, title: "Client-Centric Approach", description: "We believe in building long-term partnerships based on trust, transparency, and results." },
        { icon: <Users size={40} />, title: "100+ Skilled Professionals", description: "An experienced, certified, and highly skilled team ready to tackle any challenge." },
        { icon: <Globe size={40} />, title: "Global Offices", description: "Offices in Canada and Chile with a major Offshore Development Center in India." },
        { icon: <Shield size={40} />, title: "Certified Organization", description: "A CMMI Level 3 and ISO/IEC 27001:2013 certified organization." },
    ];

    return (
        <section className="py-16 sm:py-20 bg-gray-50 overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Who We Are?</h2>
                </div>
                <div ref={whoWeAreRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                    <div className={`space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-700 transition-all duration-1000 ease-out ${isWhoWeAreVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`}>
                        <p>
                            At Canopus Infosystems, we are a global IT brand helping businesses solve their technology challenges. Our team of skilled professionals is dedicated to delivering high-quality, reliable, and scalable solutions that drive growth and efficiency.
                        </p>
                    </div>
                    <div className={`transition-all duration-1000 ease-out ${isWhoWeAreVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}>
                        <img 
                            src="https://images.unsplash.com/photo-1560250056-be7f0921a2f3?q=80&w=2809&auto=format&fit=crop" 
                            alt="Business handshake" 
                            className="rounded-lg shadow-2xl w-full h-auto"
                        />
                    </div>
                </div>
                <div ref={infoCardsRef} className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {infoCardsData.map((card, index) => {
                        return (
                            <div 
                                key={card.title} 
                                className={`transition-all duration-700 ease-out`} 
                                style={{ 
                                    transitionDelay: `${index * 150}ms`, 
                                    transform: isInfoCardsVisible ? 'translateY(0)' : 'translateY(20px)', 
                                    opacity: isInfoCardsVisible ? 1 : 0 
                                }}
                            >
                                <InfoCard 
                                    icon={card.icon}
                                    title={card.title}
                                    description={card.description}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}