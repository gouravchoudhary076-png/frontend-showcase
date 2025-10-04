"use client";

import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, Zap, Shield, Users, Globe, BrainCircuit, BarChart, Settings, Database, Activity, Target } from 'lucide-react';

// Custom Hook for Scroll Animations
const useScrollAnimation = (threshold = 0.1): [React.RefObject<HTMLElement>, boolean] => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold }
        );

        const currentRef = ref.current;
        if (currentRef) observer.observe(currentRef);
        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, [ref, threshold]);

    return [ref, isVisible];
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) => (
    <div className="bg-gray-800 p-6 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="inline-block text-cyan-400 mb-4">{icon}</div>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
    </div>
);

const ServiceItem = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string; }) => (
     <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 text-green-600 mt-1">{icon}</div>
        <div>
            <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    </div>
);

export default function FeaturesSection() {
    const [whyCanopusRef, isWhyCanopusVisible] = useScrollAnimation(0.2);

    return (
        <>
            {/* 3. Why ZennoSquad Section */}
            <section ref={whyCanopusRef} className="py-20 lg:py-24 bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold">Why <span className="text-cyan-400">ZennoSquad</span> for Business Intelligence?</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <CheckCircle size={32} />, title: "Proven Expertise", description: "Years of experience in delivering high-impact BI solutions." },
                            { icon: <Zap size={32} />, title: "Agile Approach", description: "Flexible and adaptive methodologies for faster results." },
                            { icon: <Shield size={32} />, title: "Data Security", description: "Robust security protocols to protect your sensitive information." },
                            { icon: <Users size={32} />, title: "Dedicated Teams", description: "Skilled professionals committed to your project's success." },
                            { icon: <Globe size={32} />, title: "Global Delivery", description: "Seamless services delivered across different time zones." },
                            { icon: <BrainCircuit size={32} />, title: "Innovative Solutions", description: "Leveraging the latest technologies and AI for better insights." },
                            { icon: <Settings size={32} />, title: "Customizable Dashboards", description: "Tailored visualizations that meet your specific business needs." },
                            { icon: <BarChart size={32} />, title: "Scalable Architecture", description: "Solutions designed to grow with your business." },
                        ].map((feature, index) => (
                             <div key={index} className={`transition-all duration-500 ease-out ${isWhyCanopusVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 100}ms`}}>
                                <FeatureCard {...feature} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

             {/* 4. Our Services Section */}
            <section className="py-20 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800">Our Services</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                        <ServiceItem icon={<Database size={24} />} title="BI Consulting" description="Strategic guidance to align your data strategy with your business goals." />
                        <ServiceItem icon={<Activity size={24} />} title="Data Warehousing" description="Building robust, scalable data warehouses for centralized data management." />
                        <ServiceItem icon={<BarChart size={24} />} title="Dashboard & Reporting" description="Creating interactive dashboards for real-time monitoring and reporting." />
                        <ServiceItem icon={<Target size={24} />} title="Predictive Analytics" description="Using advanced models to forecast trends and predict future outcomes." />
                        <ServiceItem icon={<Settings size={24} />} title="ETL Development" description="Efficiently extracting, transforming, and loading data from various sources." />
                        <ServiceItem icon={<BrainCircuit size={24} />} title="Machine Learning" description="Implementing ML algorithms to uncover deeper insights and automate processes." />
                    </div>
                </div>
            </section>
        </>
    );
}
