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
const FeatureIcon = ({ children }) => (
    <div className="bg-blue-900/20 text-cyan-300 rounded-full h-16 w-16 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-cyan-400/20 group-hover:text-white">
        {children}
    </div>
);
const TuningIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"></path></svg>;
const BlueprintIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>;
const ApiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.72"></path><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.72-1.72"></path></svg>;
const SecurityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0110 0v4"></path></svg>;
const ScalabilityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6l3 6h12l3-6H3zm0 6v6h18v-6"></path></svg>;
const SupportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19a7 7 0 100-14 7 7 0 000 14zm0 0v-4"></path></svg>;
const RobotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8v4H4v8h4v4h8v-4h4V8h-4zM8 12h8"/></svg>;
const CodeIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>);
const BrainCircuitIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69a3.6 3.6 0 0 1 .1-2.64s.84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.73c0 .27.16.59.67.5A10 10 0 0 0 22 12a10 10 0 0 0-10-10z"></path></svg>);
const MedalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6l2.5 5 5.5.8-4 3.9.9 5.4-4.9-2.6L7.1 21.1l.9-5.4-4-3.9 5.5-.8L12 6z"/></svg>;
const GearIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-4m0-12V4m8 8h4m-12 0H4m11.5-7.5l-3 3-3-3m6 15l-3-3-3 3"/></svg>;
const CycleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2m0 16v2m8.4-12.4l-1.4 1.4M5 19l-1.4-1.4M22 12h-2M4 12H2m12.4-8.4l1.4-1.4M7 5L5.6 3.6M12 18a6 6 0 100-12 6 6 0 000 12z"/></svg>;
const LightbulbIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19a5 5 0 0110 0H9zM12 2a7 7 0 017 7c0 3-2 5-2 5H7s-2-2-2-5a7 7 0 017-7z"/></svg>;
const UserStarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 17.75l-6.17 3.25 1.18-6.88-5-4.87 6.9-1 3.08-6.25 3.08 6.25 6.9 1-5 4.87 1.18 6.88z"/></svg>;
const GroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;

// === Components for this page ===

const LlmAnimationSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.4, triggerOnce: true });
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (!isInView) return; 
        const sequence = [2000, 1500, 2500, 2000, 1500, 1500, 3000]; 
        const timer = setTimeout(() => {
            if (step >= sequence.length) {
                setStep(0);
            } else {
                setStep(prev => prev + 1);
            }
        }, step >= sequence.length ? 5000 : sequence[step]);
        return () => clearTimeout(timer);
    }, [step, isInView]);

    return (
        <div ref={ref} className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className={`transition-all duration-1000 ease-in-out ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Large Language Model <span className="text-green-500">Tuning</span> and Consulting
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        We specialize in fine-tuning and consulting for large language models. Witness how our evaluation process transforms a generic model into a powerful, precise tool tailored to your needs.
                    </p>
                </div>
                <div className={`bg-gray-100 rounded-xl shadow-2xl h-[32rem] p-6 flex flex-col justify-center items-center relative overflow-hidden transition-all duration-1000 ease-in-out ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                    <p className="absolute top-8 text-gray-500 font-semibold text-xl transition-opacity duration-500">
                        {step < 3 ? "Standard LLM Process (Fails)" : "Fine-Tuned LLM Process (Succeeds)"}
                    </p>
                    <div className="w-full flex justify-between items-center absolute top-1/2 -translate-y-1/2 px-8">
                        <div className="flex flex-col items-center space-y-2">
                             <svg className="w-16 h-16 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span className="font-bold text-gray-700">USER</span>
                        </div>
                        <div className="flex flex-col items-center space-y-4">
                            <div className={`w-24 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md transition-all duration-500 ${step === 1 || step === 4 ? 'animate-pulse ring-4 ring-blue-400' : ''}`}>LLM</div>
                             <div className={`transition-opacity duration-700 ${step >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                                 <svg className="w-8 h-8 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                             </div>
                            <div className={`w-24 h-16 bg-cyan-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md transition-all duration-700 ${step >= 3 ? 'opacity-100' : 'opacity-0'} ${step === 5 ? 'animate-pulse ring-4 ring-cyan-400' : ''}`}>EVAL</div>
                        </div>
                        <div className="flex flex-col items-center space-y-2">
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${step === 2 ? 'bg-red-200 ring-4 ring-red-500' : ''} ${step >= 6 ? 'bg-green-200 ring-4 ring-green-500' : 'bg-gray-200'}`}>
                                 {step === 2 && <span className="text-4xl">❌</span>}
                                 {step >= 6 && <span className="text-4xl">✅</span>}
                                 {(step < 2 || (step > 2 && step < 6)) && <span className="text-2xl text-gray-500">?</span>}
                            </div>
                             <span className="font-bold text-gray-700">OUTPUT</span>
                        </div>
                    </div>
                    <div className={`absolute top-1/2 -translate-y-10 left-24 px-3 py-1 bg-white rounded-lg shadow-xl text-sm transition-all duration-1000 ease-in-out font-medium text-gray-900 ${step === 0 || step === 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                        Query
                    </div>
                    <div className={`absolute top-1/2 -translate-y-10 left-1/2 -translate-x-8 px-3 py-1 bg-red-100 text-red-700 rounded-lg shadow-xl text-sm transition-all duration-1000 ease-in-out font-medium ${step === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'} ${step === 2 ? 'left-[calc(100%-10rem)] opacity-0 scale-50' : ''}`}>
                        Inaccurate Response
                    </div>
                     <div className={`absolute top-1/2 -translate-y-10 left-1/2 -translate-x-8 px-3 py-1 bg-green-100 text-green-700 rounded-lg shadow-xl text-sm transition-all duration-1000 ease-in-out font-medium ${step === 5 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'} ${step === 6 ? 'left-[calc(100%-10rem)] opacity-0 scale-50' : ''}`}>
                        Optimized Answer
                     </div>
                </div>
            </div>
        </div>
    );
};

const WhyCanopusSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const features = [
        { text: "Expertise in LLM Fine-Tuning", icon: <TuningIcon /> },
        { text: "Custom Model Development", icon: <BlueprintIcon /> },
        { text: "Seamless API Integration", icon: <ApiIcon /> },
        { text: "Data Privacy and Security", icon: <SecurityIcon /> },
        { text: "Scalable Solutions", icon: <ScalabilityIcon /> },
        { text: "Comprehensive Support & Maintenance", icon: <SupportIcon /> }
    ];

    return (
        <div ref={ref} className="bg-gray-900 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden shiny-bg">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className={`text-4xl font-extrabold text-white sm:text-5xl transition-all duration-1000 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    Why Canopus for LLM Development?
                </h2>
                <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <div key={index} className={`bg-blue-900/30 backdrop-blur-sm border border-blue-500/30 p-8 rounded-2xl flex flex-col items-center group transition-all duration-700 ease-out hover:border-cyan-400 hover:scale-[1.02] ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: `${index * 150}ms`}}>
                            <FeatureIcon>{feature.icon}</FeatureIcon>
                            <h3 className="text-xl font-semibold text-gray-200 group-hover:text-white transition-colors">{feature.text}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Main App Component for this page ---
export default function App1() {
    return (
        <div className="bg-white font-sans min-h-screen">
            <LlmAnimationSection />
            <WhyCanopusSection />
             <style>{`
                 .shiny-bg {
                     background: linear-gradient(110deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
                     position: relative;
                 }
                 .shiny-bg::after {
                     content: '';
                     position: absolute;
                     top: 0;
                     left: -150%;
                     width: 100%;
                     height: 100%;
                     background: linear-gradient(90deg, transparent, rgba(45, 212, 191, 0.15), transparent); 
                     animation: shine 5s infinite linear;
                 }
                 @keyframes shine {
                     0% { left: -100%; }
                     100% { left: 100%; }
                 }
             `}</style>
        </div>
    );
}
