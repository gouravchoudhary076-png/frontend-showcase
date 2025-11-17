"use client";
import React, { useState, useEffect } from 'react';

// === Dependencies: Hooks & Icons (Copied for isolated functionality) ===
const useInView = (options = { threshold: 0.2, triggerOnce: true }) => {
    const [ref, setRef] = useState(null);
    const [isInView, setIsInView] = useState(false);
    useEffect(() => {
        if (!ref || typeof window.IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                if (options.triggerOnce) { observer.unobserve(entry.target); }
            } else if (!options.triggerOnce) {
                setIsInView(false);
            }
        }, options);
        observer.observe(ref);
        return () => { if (ref) { observer.unobserve(ref); } };
    }, [ref, options.threshold, options.triggerOnce]);
    return [setRef, isInView];
};
const CodeIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>);

// === Components for this page ===

const IndustriesSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });
    const industries = [
        "Healthcare & Pharma", "Financial Services", "E-commerce & Retail", "Education Technology", 
        "Real Estate & Property Tech", "Manufacturing", "Legal & Compliance", "Logistics & Supply Chain"
    ];

    // Placeholder image generation function to ensure consistency
    const getPlaceholderUrl = (text: string) => `https://placehold.co/150x150/0f172a/fff?text=${text.replace(/[^a-zA-Z0-9]/g, '+')}&font=inter&fontSize=30`;

    return (
        <div ref={ref} className="py-20 bg-white px-4">
            <div className={`max-w-7xl mx-auto text-center transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-12">Industries We <span className="text-blue-600">Empower</span></h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {industries.map((industry, index) =>(
                        <div key={industry} className={`bg-gray-100 rounded-xl shadow-md p-6 flex flex-col items-center justify-center transition-all duration-500 ease-out hover:shadow-xl hover:bg-gray-200 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: `${index * 100}ms`}}>
                            <img 
                                src={getPlaceholderUrl(industry.split('&')[0].trim())} 
                                alt={industry} 
                                className="rounded-lg mb-4 w-full h-auto max-w-[150px] object-cover" 
                                onError={(e) => { e.target.onerror = null; e.target.src = getPlaceholderUrl('Industry'); }}
                            />
                            <h3 className="font-semibold text-gray-800 text-center">{industry}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const CtaSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.5, triggerOnce: true });
    return (
        <div ref={ref} className="bg-gray-800">
            <div className={`max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    <span className="block">Ready to <span className="text-cyan-400">Transform</span> Your Business with LLMs?</span>
                    <span className="block text-green-400 mt-1">Book a Free Consultation with our Experts Today.</span>
                </h2>
                <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
                    <div className="inline-flex rounded-md shadow">
                        <a href="#" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-green-500 hover:bg-green-600 transition-colors transform hover:scale-[1.05] active:scale-95">
                            Get Started
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main App Component for this page ---
export default function App4() {
    return (
        <div className="bg-white font-sans min-h-screen">
            <IndustriesSection />
            <CtaSection />
        </div>
    );
}
