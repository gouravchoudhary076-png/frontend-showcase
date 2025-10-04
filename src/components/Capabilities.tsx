import React from 'react';

// Data for the capability cards to keep the JSX clean
const capabilities = [
    {
        imgSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto-format&fit=crop",
        alt: "Advanced Analytics",
        title: "Advanced Analytics & Business Intelligence",
        color: "bg-teal-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2706&auto=format&fit=crop",
        alt: "Application Development",
        title: "Enterprise Application Development",
        color: "bg-teal-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto-format&fit=crop",
        alt: "Cloud Transformation",
        title: "Cloud Transformation and Implementation",
        color: "bg-teal-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=2580&auto=format&fit=crop",
        alt: "Drones Software",
        title: "Drones Software Development and IoT",
        color: "bg-teal-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto-format&fit=crop",
        alt: "Software Support",
        title: "Software Support and Maintenance",
        color: "bg-teal-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1560250097-4861786937ce?q=80&w=2574&auto=format&fit=crop",
        alt: "Hire Developers",
        title: "Hire Front-End Developers",
        color: "bg-red-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1599658880112-0545462a353c?q=80&w=2670&auto-format&fit=crop",
        alt: "Hire Node Developers",
        title: "Hire Node Developers",
        color: "bg-teal-400"
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1614028674026-a83895565620?q=80&w=2670&auto=format&fit=crop",
        alt: "Salesforce Consulting",
        title: "Salesforce Consulting",
        color: "bg-teal-400"
    }
];

// Data for the expertise section
const expertiseData = [
    {
        imgSrc: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2670&auto=format&fit=crop",
        name: "Healthcare",
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2670&auto=format&fit=crop",
        name: "Oil & Gas",
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=2574&auto=format&fit=crop",
        name: "Logistics",
    },
    {
        imgSrc: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2532&auto=format&fit=crop",
        name: "Retail",
    },
];

// Reusable component for the parallax effect sections
interface ParallaxSectionProps {
    imageUrl: string;
    children: React.ReactNode;
    className?: string;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({ imageUrl, children, className }) => (
    <div
        className={`relative bg-cover bg-center bg-no-repeat bg-fixed ${className}`}
        style={{ backgroundImage: `url(${imageUrl})` }}
    >
        {children}
    </div>
);

// Component for a single capability card
interface CapabilityCardProps {
    imgSrc: string;
    alt: string;
    title: string;
    color: string;
}

const CapabilityCard: React.FC<CapabilityCardProps> = ({ imgSrc, alt, title, color }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
        <img src={imgSrc} alt={alt} className="w-full h-48 object-cover" />
        <div className="p-6 text-center">
            <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            <div className={`mt-3 h-1 w-16 ${color} mx-auto rounded`}></div>
        </div>
    </div>
);

// New Component for the "Why Us" section
const WhyUsSection = () => (
    <div className="bg-gray-100 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="order-2 md:order-1">
                <div className="mb-4">
                    <span className="text-orange-500 font-semibold text-lg">Why Us</span>
                    <div className="w-16 h-0.5 bg-orange-500 mt-1"></div>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
                    Our Next-Gen IT Solutions Can Revolutionize the Way Your Business Leverage Technology
                </h2>
                <p className="text-gray-600 leading-relaxed">
                    We aim to be your partner in growing your business to new heights by leveraging custom IT solutions and technology services beyond imagination. We aim to be your partners in growing your business to new heights and ensuring automation.
                </p>
            </div>
            {/* Image */}
            <div className="order-1 md:order-2">
                <img 
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2574&auto=format&fit=crop" 
                    alt="Business team collaborating in a meeting" 
                    className="rounded-lg shadow-2xl w-full h-auto object-cover"
                />
            </div>
        </div>
    </div>
);

// New Component for the final Call-to-Action banner
const CtaBanner = () => (
     <div className="bg-slate-800 py-10 px-6 md:px-12 -mt-px">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white max-w-4xl">
                Looking for Partners to Grow Your Business with Exceptional IT Services?
            </h2>
            <a
                href="#"
                className="inline-block bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600 transition-colors duration-300 whitespace-nowrap shadow-lg"
            >
                Connect With Our Experts
            </a>
        </div>
    </div>
);

// New Component for the "Expertise" section
const ExpertiseSection = () => (
    <div className="bg-amber-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Expertise Is Not Bounded by Industries</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {expertiseData.map((item, index) => (
                    <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
                        <img 
                            src={item.imgSrc} 
                            alt={item.name} 
                            className={`w-full h-80 object-cover transform transition-transform duration-500 ease-in-out ${index === expertiseData.length - 1 ? '' : 'group-hover:scale-110'}`} 
                        />
                        <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${index === expertiseData.length - 1 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                            {/* Conditionally render button on the last item */}
                            {index === expertiseData.length - 1 ? (
                                <a href="#" className="bg-orange-500 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-600 transition-colors duration-300 shadow-lg">
                                    Explore More
                                </a>
                            ) : (
                                <span className="text-white text-xl font-bold border-2 border-orange-400 bg-orange-500/50 py-2 px-6 rounded-md">
                                    {item.name}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);


// Main App Component
export default function App() {
    return (
        <div className="bg-gray-100" style={{ fontFamily: "'Inter', sans-serif" }}>
            
            {/* --- Hero Parallax Section --- */}
            <ParallaxSection 
                imageUrl="https://images.unsplash.com/photo-1484589065579-248aad0d8b13?q=80&w=2592&auto=format&fit=crop"
                className="min-h-[70vh] md:min-h-screen flex items-center justify-center"
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 max-w-4xl w-full mx-auto p-8 text-center text-white">
                    <div className="bg-slate-900/80 backdrop-blur-sm p-8 md:p-12 rounded-lg shadow-2xl">
                        <h1 className="text-3xl md:text-5xl font-bold mb-4">
                            Implementing AI Vision to Automate Surveillance
                        </h1>
                        <p className="text-lg md:text-xl mb-6 text-slate-300">
                            Discover how we use cutting-edge technology to detect issues before they become problems.
                        </p>
                        <a
                            href="#"
                            className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors duration-300"
                        >
                            Read Case Study &gt;
                        </a>
                    </div>
                </div>
            </ParallaxSection>

            {/* --- Capabilities Section --- */}
            <div className="bg-white py-20 px-6 md:px-12">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Capabilities</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {capabilities.map((card, index) => (
                            <CapabilityCard key={index} {...card} />
                        ))}
                    </div>
                    <div className="mt-16 space-y-6 text-gray-700 leading-relaxed max-w-4xl mx-auto text-center">
                        
                    </div>
                </div>
            </div>

           
            {/* --- Call to Action Banner --- */}
            <CtaBanner />

            {/* --- Why Us Section --- */}
            <WhyUsSection />

            {/* --- Expertise Section --- */}
            <ExpertiseSection />

        </div>
    );
}



