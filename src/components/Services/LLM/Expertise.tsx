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
const MedalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6l2.5 5 5.5.8-4 3.9.9 5.4-4.9-2.6L7.1 21.1l.9-5.4-4-3.9 5.5-.8L12 6z"/></svg>;
const GearIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-4m0-12V4m8 8h4m-12 0H4m11.5-7.5l-3 3-3-3m6 15l-3-3-3 3"/></svg>;
const CycleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2m0 16v2m8.4-12.4l-1.4 1.4M5 19l-1.4-1.4M22 12h-2M4 12H2m12.4-8.4l1.4-1.4M7 5L5.6 3.6M12 18a6 6 0 100-12 6 6 0 000 12z"/></svg>;
const RobotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8v4H4v8h4v4h8v-4h4V8h-4zM8 12h8"/></svg>;
const LightbulbIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19a5 5 0 0110 0H9zM12 2a7 7 0 017 7c0 3-2 5-2 5H7s-2-2-2-5a7 7 0 017-7z"/></svg>;
const UserStarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 17.75l-6.17 3.25 1.18-6.88-5-4.87 6.9-1 3.08-6.25 3.08 6.25 6.9 1-5 4.87 1.18 6.88z"/></svg>;
const GroupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;

// === Components for this page ===

const ExpertiseSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const expertiseData = [
        { icon: <MedalIcon />, text: "5+ Years of Deep Expertise in AI and Machine Learning" },
        { icon: <GearIcon />, text: "Tailored Solutions & Customization" },
        { icon: <CycleIcon />, text: "Comprehensive End-to-End Development" },
        { icon: <RobotIcon />, text: "Advanced Automation & Integration" },
        { icon: <LightbulbIcon />, text: "Intelligent Decision-Making" },
        { icon: <UserStarIcon />, text: "Enhanced User Experience" },
        { icon: <GroupIcon />, text: "50+ Dedicated LLM Experts" },
        { icon: <ShieldIcon />, text: "Data Security & Compliance" },
    ];

    return (
        <div ref={ref} className="bg-white py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className={`text-3xl font-extrabold text-gray-900 text-center mb-12 transition-all duration-1000 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    Our Unmatched <span className="text-green-600">LLM Expertise</span>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {expertiseData.map((item, index) => (
                        <div key={index} className={`flex flex-col items-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg hover:ring-2 hover:ring-green-300 transition-all duration-500 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                            <div className="text-green-500 mb-4">
                                {React.cloneElement(item.icon, { className: "w-10 h-10" })}
                            </div>
                            <h3 className="text-md font-semibold text-gray-800">{item.text}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ToolsSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const tools = ["OpenAI API", "LangChain/LlamaIndex", "Hugging Face Ecosystem", "Vector Databases (Pinecone/Weaviate)", "Cloud ML Platforms (Vertex AI, Azure ML)"];
    return (
        <div ref={ref} className="bg-gray-100 py-16 px-4">
            <div className={`max-w-7xl mx-auto text-center transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-12">LLM Tools & Frameworks We Master</h2>
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
                    {tools.map((tool, index) => (
                        <div key={tool} className={`flex flex-col items-center space-y-2 transition-all duration-500 ease-out p-4 rounded-xl bg-white shadow-lg hover:shadow-xl hover:scale-[1.05] ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} style={{transitionDelay: `${index * 100}ms`}}>
                             <div className="bg-green-100 p-3 rounded-full text-green-600"><CodeIcon/></div>
                             <p className="font-semibold text-gray-700 text-sm md:text-base">{tool}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// --- Main App Component for this page ---
export default function App2() {
    return (
        <div className="bg-white font-sans min-h-screen">
            <ExpertiseSection />
            <ToolsSection />
        </div>
    );
}
