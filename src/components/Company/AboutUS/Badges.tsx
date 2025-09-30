"use client";

import React, { useState, useEffect, useRef } from 'react';

export default function QualityBadgesSection() {
    const badgesRef = useRef(null);
    const [isBadgesVisible, setIsBadgesVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setIsBadgesVisible(entry.isIntersecting), { threshold: 0.4 });
        if (badgesRef.current) observer.observe(badgesRef.current);
        return () => {
            if (badgesRef.current) observer.unobserve(badgesRef.current);
        };
    }, []);

    return (
        <section ref={badgesRef} className="py-16 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-teal-500">
                        Our Quality Badges
                    </h2>
                </div>
                <div className="flex justify-center items-center flex-wrap gap-8 sm:gap-12">
                    <div className={`transition-all duration-500 ease-out ${isBadgesVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1/2'}`}>
                        <img src="https://www.canopusinfosystems.com/wp-content/uploads/2021/09/iso.png" alt="ISO Badge" className="h-20 sm:h-24 w-auto" />
                    </div>
                    <div className={`transition-all duration-500 ease-out ${isBadgesVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{ transitionDelay: '250ms' }}>
                        <img src="https://www.canopusinfosystems.com/wp-content/uploads/2021/09/9001.png" alt="ISO 9001 Badge" className="h-20 sm:h-24 w-auto" />
                    </div>
                    <div className={`transition-all duration-500 ease-out ${isBadgesVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{ transitionDelay: '500ms' }}>
                        <img src="https://www.canopusinfosystems.com/wp-content/uploads/2021/09/cmmi.png" alt="CMMI Badge" className="h-20 sm:h-24 w-auto" />
                    </div>
                </div>
            </div>
        </section>
    );
}

