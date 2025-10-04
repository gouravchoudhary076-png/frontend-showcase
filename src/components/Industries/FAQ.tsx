"use client";
import React, { useState, useEffect, useRef } from 'react';

// --- SVG Icons ---
// Right Arrow Icon
const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

// Sparkles Icon for Gemini Feature
const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v2.586l.293-.293a1 1 0 111.414 1.414l-2 2a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 6.586V4a1 1 0 011-1zM4 9a1 1 0 011-1h2.586l-.293-.293a1 1 0 111.414-1.414l2 2a1 1 0 010 1.414l-2 2a1 1 0 11-1.414-1.414L7.586 10H5a1 1 0 01-1-1zm12 0a1 1 0 01-1 1h-2.586l.293.293a1 1 0 11-1.414 1.414l-2-2a1 1 0 010-1.414l2-2a1 1 0 111.414 1.414L12.414 10H15a1 1 0 011 1zm-6 5a1 1 0 011 1v2.586l.293-.293a1 1 0 111.414 1.414l-2 2a1 1 0 01-1.414 0l-2-2a1 1 0 111.414-1.414L9 16.586V15a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);


// --- Reusable Components ---
// Custom Input field
interface FormInputProps {
    id: string;
    name: string;
    type?: string;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FormInput: React.FC<FormInputProps> = ({ id, name, type = 'text', placeholder, value, onChange }) => (
    <div>
        <label htmlFor={id} className="sr-only">{placeholder}</label>
        <input
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            required
        />
    </div>
);

// --- Main Components ---
// Left Column: Contact Form
const ContactForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [geminiResponse, setGeminiResponse] = useState('');
    const [formSubmitted, setFormSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const callGeminiAPI = async () => {
        setIsLoading(true);
        setGeminiResponse('');
        const apiKey = ""; // Canvas runtime isitamatically provides this.
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

        const prompt = `You are a friendly and professional customer support assistant for a tech solutions company. A potential client named ${formData.firstName} ${formData.lastName} has sent the following inquiry: "${formData.message}". Based on their message, write a brief, helpful, and reassuring acknowledgment email draft (under 80 words). Assure them that the right team will review their message and contact them shortly. Sign off from "The Support Team".`;

        const payload = {
            contents: [{ parts: [{ text: prompt }] }]
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
            setGeminiResponse(text || "Thank you for your message! We've received it and our team will get back to you shortly.");
        } catch (error) {
            console.error("Gemini API error:", error);
            setGeminiResponse("Thank you for reaching out. We've received your message and will be in touch soon.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        setFormSubmitted(true);
        await callGeminiAPI();
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-xl w-full">
            {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <FormInput id="firstName" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
                        <FormInput id="lastName" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
                    </div>
                    <FormInput id="email" name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                    <FormInput id="phone" name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
                    <div>
                        <label htmlFor="message" className="sr-only">Your Message</label>
                        <textarea id="message" name="message" rows={5} placeholder="Your Message" value={formData.message} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm" required></textarea>
                    </div>
                    <div className="flex items-center justify-center p-3 border border-gray-300 rounded-md bg-gray-50">
                        <p className="text-gray-500 text-xs">reCAPTCHA Placeholder</p>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 text-base shadow-md">
                        Send
                    </button>
                </form>
            ) : (
                <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Thank You!</h3>
                    <p className="text-gray-600 mb-4 text-sm">We have received your message. Here is a preview of our acknowledgment email.</p>
                    {isLoading && <p className="text-blue-600 animate-pulse text-sm">✨ AI hamara jawab taiyaar kar raha hai...</p>}
                    {geminiResponse && (
                        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-left">
                            <h4 className="font-bold text-blue-800 flex items-center mb-2 text-sm"><SparklesIcon /> AI-Generated Reply Draft</h4>
                            <p className="text-gray-700 whitespace-pre-wrap text-sm">{geminiResponse}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// Right Column: Help Section
const HelpSection = () => {
    // Logo data for the carousel - now with 16 logos
    const logos = [
        { name: 'Verizon', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Verizon' },
        { name: 'UNOC', src: 'https://placehold.co/150x50/f0f0f0/333333?text=UNOC' },
        { name: 'Crave Retail', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Crave+Retail' },
        { name: 'Apex Global', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Apex+Global' },
        { name: 'NextCorp', src: 'https://placehold.co/150x50/f0f0f0/333333?text=NextCorp' },
        { name: 'Innovate Inc', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Innovate+Inc' },
        { name: 'Quantum', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Quantum' },
        { name: 'Stellar', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Stellar' },
        { name: 'Pioneer', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Pioneer' },
        { name: 'Momentum', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Momentum' },
        { name: 'Synergy', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Synergy' },
        { name: 'Catalyst', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Catalyst' },
        { name: 'Zenith', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Zenith' },
        { name: 'Evolve', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Evolve' },
        { name: 'Fusion', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Fusion' },
        { name: 'Vertex', src: 'https://placehold.co/150x50/f0f0f0/333333?text=Vertex' },
    ];
    
    // We duplicate the logos to create a seamless loop
    const extendedLogos = [...logos, ...logos];

    return (
        <div className="w-full">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">How Can We Help?</h2>
            <p className="text-gray-600 mb-6">
                Please select a topic below related to your inquiry. If you don't find what you need, fill out our contact form.
            </p>
            <div className="space-y-6">
                <a href="#" className="flex items-center justify-between group pb-3 border-b border-gray-200 hover:border-blue-500 transition-all">
                    <div>
                        <h3 className="text-lg font-semibold text-blue-600">Hire a Developer</h3>
                        <p className="text-gray-500 text-sm">Hire a dedicated developer to be an indistinguishable part of your existing team</p>
                    </div>
                    <ArrowRightIcon />
                </a>
                <a href="#" className="flex items-center justify-between group pb-3 border-b border-gray-200 hover:border-blue-500 transition-all">
                    <div>
                        <h3 className="text-lg font-semibold text-orange-500">Careers</h3>
                        <p className="text-gray-500 text-sm">Be a part of the best work family across the globe and boost your career in Tech</p>
                    </div>
                    <ArrowRightIcon />
                </a>
            </div>

            {/* Trusted By Section */}
            <div className="mt-10">
                <h3 className="text-base font-semibold text-gray-700 mb-5">Trusted By</h3>
                <div className="relative w-full overflow-hidden group">
                     <style>
                        {`
                        @keyframes scroll {
                            0% { transform: translateX(0); }
                            100% { transform: translateX(-50%); }
                        }
                        .animate-scroll {
                            animation: scroll 40s linear infinite;
                        }
                        .group-hover\\:animate-pause:hover .animate-scroll {
                            animation-play-state: paused;
                        }
                        `}
                    </style>
                    <div className="flex w-max animate-scroll" onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'} onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}>
                         {extendedLogos.map((logo, index) => (
                            <div key={index} className="flex-shrink-0 w-40 px-6">
                                <img src={logo.src} alt={logo.name} className="h-10 object-contain mx-auto grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};


// Main App Component
export default function App() {
    return (
        <div className="bg-gray-50 min-h-screen flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
                {/* Left Column */}
                <ContactForm />

                {/* Right Column */}
                <HelpSection />
            </div>
        </div>
    );
}

