"use client";

import React, { useState, useEffect, useRef } from 'react';

export default function MissionSection() {
    const missionRef = useRef(null);
    const [isMissionVisible, setIsMissionVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsMissionVisible(entry.isIntersecting);
            },
            { threshold: 0.2 }
        );

        if (missionRef.current) {
            observer.observe(missionRef.current);
        }

        return () => {
            if (missionRef.current) {
                observer.unobserve(missionRef.current);
            }
        };
    }, []);

    return (
        <section 
            ref={missionRef} 
            className="py-80 sm:py-96 bg-cover bg-center relative overflow-hidden"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto-format&fit=crop')" }}
        >
            <div className="absolute inset-0 bg-black bg-opacity-70"></div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <p className={`text-xl sm:text-2xl md:text-3xl font-medium text-white transition-all duration-1000 ease-out ${isMissionVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    <span className="font-bold text-green-400">Our mission</span> is to make people’s lives easier by creating rich, user-centric software and products for common businesses using state-of-the-art technology over the internet.
                </p>
            </div>
        </section>
    );
}

