"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Search, FileText, Code, Rocket } from 'lucide-react';

// Custom Hook for Scroll Animations
const useScrollAnimation = (threshold = 0.1) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
                else setIsVisible(false);
            },
            { threshold }
        );
        if (ref.current) observer.observe(ref.current);
        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };
    }, [threshold]);
    return [ref, isVisible] as const;
};

interface ApproachCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    color: string;
}

const ApproachCard: React.FC<ApproachCardProps> = ({ icon, title, description, color }) => (
    <div className={`p-8 rounded-lg text-white shadow-lg`} style={{ backgroundColor: color }}>
        <div className="mb-4">{icon}</div>
        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p>{description}</p>
    </div>
);

interface IndustryCardProps {
    image: string;
    name: string;
}

const IndustryCard: React.FC<IndustryCardProps> = ({ image, name }) => (
    <div className="relative rounded-lg overflow-hidden group">
        <img src={image} alt={name} className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <h3 className="text-white font-bold text-lg">{name}</h3>
        </div>
    </div>
);

export default function ApproachSection() {
    const [approachRef, isApproachVisible] = useScrollAnimation(0.3);
    const [industriesRef, isIndustriesVisible] = useScrollAnimation(0.1);

    return (
        <>
            {/* 6. Data Analytics Approach Section */}
            <section ref={approachRef} className="py-20 lg:py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                         <h2 className="text-4xl font-bold text-gray-800">Our Data Analytics Approach</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className={`transition-all duration-500 ease-out ${isApproachVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `0ms`}}>
                             <ApproachCard icon={<Search size={32} />} title="Discover" description="We start by understanding your business objectives and data sources." color="#EF4444" />
                        </div>
                        <div className={`transition-all duration-500 ease-out ${isApproachVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `150ms`}}>
                            <ApproachCard icon={<FileText size={32} />} title="Design" description="We design a tailored BI architecture and data models for your needs." color="#3B82F6" />
                        </div>
                        <div className={`transition-all duration-500 ease-out ${isApproachVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `300ms`}}>
                             <ApproachCard icon={<Code size={32} />} title="Develop" description="Our experts develop and implement the BI solution with precision." color="#10B981" />
                        </div>
                        <div className={`transition-all duration-500 ease-out ${isApproachVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `450ms`}}>
                            <ApproachCard icon={<Rocket size={32} />} title="Deploy" description="We ensure a seamless deployment and provide ongoing support." color="#F59E0B" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Industries Section */}
            <section ref={industriesRef} className="py-20 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800">Industries We Have Been <span className="text-green-600">Helping</span></h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                       {[
                           { name: 'Healthcare', image: 'https://images.unsplash.com/photo-1538933393432-311f97394c8b?q=80&w=2862&auto=format&fit=crop' },
                           { name: 'Finance', image: 'https://images.unsplash.com/photo-1579621970795-87f54f1235f2?q=80&w=2940&auto=format&fit=crop' },
                           { name: 'Retail', image: 'https://images.unsplash.com/photo-1528698827591-e19a72a56281?q=80&w=2940&auto=format&fit=crop' },
                           { name: 'Manufacturing', image: 'https://images.unsplash.com/photo-1580982327090-d54bae01a20a?q=80&w=2892&auto=format&fit=crop' },
                           { name: 'Logistics', image: 'https://images.unsplash.com/photo-1587293852726-70cdb15c2866?q=80&w=2940&auto=format&fit=crop' },
                           { name: 'Technology', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2940&auto=format&fit=crop' },
                       ].map((industry, index) => (
                           <div key={index} className={`transition-all duration-500 ease-out ${isIndustriesVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: `${index * 100}ms`}}>
                               <IndustryCard {...industry} />
                           </div>
                       ))}
                    </div>
                </div>
            </section>
        </>
    );
}
