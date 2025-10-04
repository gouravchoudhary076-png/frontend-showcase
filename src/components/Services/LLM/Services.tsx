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
const DatabaseIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>);
const BrainCircuitIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69a3.6 3.6 0 0 1 .1-2.64s.84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.73c0 .27.16.59.67.5A10 10 0 0 0 22 12a10 10 0 0 0-10-10z"></path></svg>);

// === Components for this page ===

const ServicesSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.3, triggerOnce: true });
    const [animationStep, setAnimationStep] = useState(0);

    useEffect(() => {
        if (!isInView || animationStep >= 5) return;
        const sequence = [500, 500, 500, 500, 500, 1000];
        
        const timer = setTimeout(() => {
            setAnimationStep(prev => prev + 1);
        }, sequence[animationStep]);
        return () => clearTimeout(timer);
    }, [animationStep, isInView]);

    const services = [
        { name: "LLM Strategy and Consulting", icon: <BrainCircuitIcon/> },
        { name: "LLM Fine-Tuning and Development (RAG, LoRA, etc.)", icon: <CodeIcon/> },
        { name: "Custom LLM Application Development (Agents, Chatbots)", icon: <CodeIcon/> },
        { name: "API Integration with Existing Enterprise Systems", icon: <DatabaseIcon/> }
    ];

    const getCardClass = (index) => {
        const base = "bg-blue-900/50 backdrop-blur-sm border border-cyan-500/30 p-6 rounded-xl flex items-center space-x-6 transition-all duration-1000 ease-out group hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20";
        if (index === 0) return `${base} ${animationStep >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`;
        if (index === 1) return `${base} ${animationStep >= 1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`;
        if (index === 2) return `${base} ${animationStep >= 4 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`;
        if (index === 3) return `${base} ${animationStep >= 3 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`;
    };

    return (
        <div ref={ref} className="bg-gray-900 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden shiny-bg">
            <div className="max-w-7xl mx-auto text-center relative">
                <h2 className={`text-4xl font-extrabold text-white sm:text-5xl transition-all duration-700 ease-out ${animationStep >= 5 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    Our Full-Spectrum <span className="text-cyan-400">Services</span>
                </h2>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
                    <div className={getCardClass(1)}>
                        <div className="bg-gray-800 p-3 rounded-lg text-cyan-300 group-hover:text-white transition-colors">{services[1].icon}</div>
                        <h3 className="text-lg font-semibold text-cyan-300 group-hover:text-white transition-colors text-left">{services[1].name}</h3>
                    </div>
                    <div className={getCardClass(0)}>
                        <div className="bg-gray-800 p-3 rounded-lg text-cyan-300 group-hover:text-white transition-colors">{services[0].icon}</div>
                        <h3 className="text-lg font-semibold text-cyan-300 group-hover:text-white transition-colors text-left">{services[0].name}</h3>
                    </div>
                    <div className={getCardClass(3)}>
                         <div className="bg-gray-800 p-3 rounded-lg text-cyan-300 group-hover:text-white transition-colors">{services[3].icon}</div>
                        <h3 className="text-lg font-semibold text-cyan-300 group-hover:text-white transition-colors text-left">{services[3].name}</h3>
                    </div>
                     <div className={getCardClass(2)}>
                         <div className="bg-gray-800 p-3 rounded-lg text-cyan-300 group-hover:text-white transition-colors">{services[2].icon}</div>
                        <h3 className="text-lg font-semibold text-cyan-300 group-hover:text-white transition-colors text-left">{services[2].name}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AdvantagesSection = () => {
    const [ref, isInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const advantages = [
        { title: "Enhanced Automation", description: "Automate complex tasks and workflows with intelligent language models, reducing manual effort by up to 80%.", color: "red" },
        { title: "Improved Decision-Making", description: "Instantly process and analyze vast amounts of unstructured data to gain deeper, actionable business insights.", color: "blue" },
        { title: "Personalized Customer Experiences", description: "Deploy sophisticated chatbots and assistants that deliver highly personalized, 24/7 customer support and interaction.", color: "green" },
    ];

    const colors = {
        red: 'from-red-50 to-red-100 border-red-300',
        blue: 'from-blue-50 to-blue-100 border-blue-300',
        green: 'from-green-50 to-green-100 border-green-300',
    }

    return (
        <div ref={ref} className="py-20 bg-gray-50 px-4">
            <div className={`max-w-7xl mx-auto text-center transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-12">Harness the Unique Advantages of Large Language Models</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {advantages.map((advantage, index) => (
                           <div key={advantage.title} className={`bg-gradient-to-br ${colors[advantage.color]} p-8 rounded-xl shadow-xl border-b-4 border-l-4 transition-all duration-500 ease-out hover:shadow-2xl hover:scale-[1.02] ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: `${index * 200}ms`}}>
                                <h3 className="text-xl font-bold text-gray-800 mb-4">{advantage.title}</h3>
                                <p className="text-gray-600">{advantage.description}</p>
                           </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Main App Component for this page ---
export default function App3() {
    return (
        <div className="bg-white font-sans min-h-screen">
            <ServicesSection />
            <AdvantagesSection />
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


