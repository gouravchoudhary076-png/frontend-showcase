import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Define primary colors used in the section
const PRIMARY_BLUE = '#00BCD4';

// Helper component to apply split-text animation using CSS transition-delay
const AnimatedSplitText = ({ text, delayOffset = 0, className = "" }) => {
    const [isVisible, setIsVisible] = useState(false);
    
    // Trigger visibility state on mount
    useEffect(() => {
        // Use a slight timeout to ensure the component is mounted before setting state
        setTimeout(() => setIsVisible(true), 100); 
    }, []);

    // Split the text into individual characters and map them
    const chars = text.split("");

    return (
        <span className="inline-block"> {/* Removed overflow-hidden here */}
            {chars.map((char, i) => (
                <span
                    key={i}
                    className={`inline-block transition-all duration-500 ease-out transform ${className} ${
                        isVisible 
                            ? "translate-y-0 opacity-100" 
                            : "translate-y-full opacity-0"
                    }`}
                    style={{ 
                        // Add sequential delay for each character
                        transitionDelay: `${delayOffset + i * 30}ms` 
                    }}
                >
                    {char === ' ' ? '\u00A0' : char} {/* Use non-breaking space for actual space */}
                </span>
            ))}
        </span>
    );
};


/**
 * SalesforceHeroBanner Component (Section 1)
 * Displays the main consulting header and CTA with split-text animation.
 */
export default function SalesforceHeroBanner() {
  return (
    <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
      <div className="absolute inset-0 flex">
        {/* Blue Background with Text (Left Half) */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center p-8 md:p-12">
          <div className="text-white w-full max-w-lg text-left">
            
            {/* Animated Main Heading - Increased mb-6 to ensure sufficient bottom space for 'g' descenders */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"> 
                <AnimatedSplitText 
                    text="Salesforce Consulting" 
                    className="text-white"
                />
                <span className="text-sm font-normal bg-white text-blue-600 px-2 py-1 rounded-full align-middle ml-2 shadow-md inline-block transform translate-y-0 opacity-100 transition-all duration-500 delay-[800ms]">(1)</span>
            </h1>

            {/* Animated Subtitle */}
            <p className="text-lg font-light mb-6">
                <AnimatedSplitText 
                    text="Transform your business with world-class Salesforce solutions." 
                    delayOffset={500} // Start subtitle animation after the header
                />
            </p>

            {/* Button */}
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
        {/* Image Placeholder (Right Half) */}
        <div className="hidden md:block md:w-1/2 bg-gray-900 relative">
          <img
            src="https://placehold.co/1000x800/292524/ffffff?text=Salesforce+Team+Consulting"
            alt="Salesforce Consulting"
            className="w-full h-full object-cover opacity-70"
            onError={(e) => e.target.src = 'https://placehold.co/1000x800/292524/ffffff?text=Salesforce+Team+Consulting'}
          />
          <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-3xl font-bold bg-blue-600 p-2 rounded-lg">
            salesforce
          </span>
        </div>
      </div>
    </section>
  );
}
