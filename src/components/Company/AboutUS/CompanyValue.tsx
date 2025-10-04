"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Leaf, Users, Globe, Heart, Handshake, Lightbulb } from 'lucide-react';

interface ValueCardProps {
    icon: React.ReactNode;
    title: string;
    animationClass: string;
    delay: string;
}

const ValueCard = ({ icon, title, animationClass, delay }: ValueCardProps) => (
    <div 
        className={`text-center p-6 border border-green-400/30 rounded-lg transition-all duration-700 ease-out ${animationClass} bg-black/20 backdrop-blur-sm hover:bg-black/40`}
        style={{ transitionDelay: delay }}
    >
        <div className="inline-block mb-4 text-green-400">
            {icon}
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
    </div>
);

export default function CompanyValuesSection() {
    const valuesRef = useRef(null);
    const [isValuesVisible, setIsValuesVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsValuesVisible(true);
            }
        }, { threshold: 0.2 });

        const currentRef = valuesRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    const companyValues = [
        { icon: <Leaf size={32} />, title: "Create wealth and prosperity" },
        { icon: <Heart size={32} />, title: "Care for our employees" },
        { icon: <Handshake size={32} />, title: "Respect" },
        { icon: <Users size={32} />, title: "Meritocratic" },
        { icon: <Globe size={32} />, title: "Improve our world" },
        { icon: <Lightbulb size={32} />, title: "Encourage entrepreneurship" },
    ];

    return (
        <section 
            ref={valuesRef}
            className="py-16 sm:py-20 text-white"
            style={{
                backgroundImage: "url('')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold">Company <span className="text-green-400">Values</span></h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {companyValues.map((value, index) => {
                        const animationClass = isValuesVisible 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-10';
                        
                        return (
                            <ValueCard 
                                key={value.title}
                                icon={value.icon} 
                                title={value.title}
                                animationClass={animationClass}
                                delay={`${index * 100}ms`} // Staggered delay for a nice effect
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}