"use client";
import React, { useState, useEffect } from "react";
import { TrendingUp, Award, Clock, Globe } from "lucide-react";

// Updated data structure for slides with text animations
const slides = [
  // Style 1: Changing the core service/concept
  {
    image: "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?q=80&w=1740&auto=format&fit=crop",
    align: 'center',
    texts: [
      { line1: "Delivering Excellence in", line2: "Technology" },
      { line1: "Delivering Excellence in", line2: "Innovation" },
      { line1: "Delivering Excellence in", line2: "Partnership" },
    ],
    buttons: [
      { text: "Why Us", style: "primary" },
      { text: "Talk to our expert", style: "secondary" },
    ],
  },
  // Style 2: Changing the core value/quality
  {
    image: "https://images.unsplash.com/photo-1506443432602-ac2fcd6f54e0?q=80&w=1808&auto=format&fit=crop",
    align: 'center',
    texts: [
      { line1: "Building Your Vision With", line2: "Passion" },
      { line1: "Building Your Vision With", line2: "Precision" },
      { line1: "Building Your Vision With", line2: "Purpose" },
    ],
    buttons: [
      { text: "Our Portfolio", style: "primary" },
      { text: "Get a Quote", style: "secondary" },
    ],
  },
  // Style 3: Left-aligned, changing technical specifics
  {
    image: "https://images.unsplash.com/photo-1534156117963-175e14cf87b3?q=80&w=1740&auto=format&fit=crop",
    align: 'left',
    texts: [
      { line1: "Empowering Growth with", line2: "Intelligent Data Solutions", line3: "Leveraging Modern Tools like", line4: "Power BI and Tableau" },
      { line1: "Empowering Growth with", line2: "Scalable Cloud Services", line3: "Leveraging Modern Tools like", line4: "AWS and Microsoft Azure" },
      { line1: "Empowering Growth with", line2: "Custom AI Integrations", line3: "Leveraging Modern Tools like", line4: "TensorFlow and PyTorch" },
    ],
    buttons: [
      { text: "See Our Solutions", style: "primary" },
      { text: "Request a Demo", style: "secondary" },
    ],
  },
   // Style 4: Left-aligned, changing business outcomes
  {
    image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1740&auto=format&fit=crop",
    align: 'left',
    texts: [
      { line1: "Revolutionize Your Business to", line2: "Maximize Your ROI", line3: "Through Strategic Tools like", line4: "Agile and Scrum Methodologies" },
      { line1: "Revolutionize Your Business to", line2: "Enhance Customer Engagement", line3: "Through Strategic Tools like", line4: "Salesforce and HubSpot CRM" },
      { line1: "Revolutionize Your Business with", line2: "Cutting-Edge LLMs", line3: "Using LLM Tools Like", line4: "LangChain and LlamaIndex" },
    ],
    buttons: [
      { text: "View Case Studies", style: "primary" },
      { text: "Contact Sales", style: "secondary" },
    ],
  },
  // Style 5: Changing the primary action/verb
  {
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=1813&auto=format&fit=crop",
    align: 'center',
    texts: [
      { line1: "Engineering", line2: "the Future, Together." },
      { line1: "Designing", line2: "the Future, Together." },
      { line1: "Building", line2: "the Future, Together." },
    ],
    buttons: [
      { text: "Learn More", style: "primary" },
      { text: "Free Consultation", style: "secondary" },
    ],
  },
];


export default function ImageSlider() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTextIndex, setActiveTextIndex] = useState(0);
  const maxSteps = slides.length;

  // Auto slide images every 15s, and reset text animation
  useEffect(() => {
    const imageTimer = setInterval(() => {
      setActiveStep((prev) => {
        const nextStep = (prev + 1) % maxSteps;
        setActiveTextIndex(0); // Reset text animation for new slide
        return nextStep;
      });
    }, 15000);
    return () => clearInterval(imageTimer);
  }, [maxSteps]);

  // Auto slide texts every 2 seconds
  useEffect(() => {
    const textTimer = setInterval(() => {
      setActiveTextIndex((prev) => (prev + 1) % slides[activeStep].texts.length);
    }, 2500); // Changed to 2.5s for a better rhythm
    return () => clearInterval(textTimer);
  }, [activeStep]); // Re-trigger when the slide changes
  
  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % maxSteps);
    setActiveTextIndex(0);
  };
  const handleBack = () => {
    setActiveStep((prev) => (prev - 1 + maxSteps) % maxSteps);
    setActiveTextIndex(0);
  };
  const handleDotClick = (index) => {
    setActiveStep(index);
    setActiveTextIndex(0);
  };

  // Stats
  const stats = [
    { icon: <TrendingUp className="h-6 w-6 text-teal-600" />, value: "850+", label: "Projects Completed" },
    { icon: <Award className="h-6 w-6 text-orange-500" />, value: "700+", label: "Satisfied Clients" },
    { icon: <Clock className="h-6 w-6 text-green-600" />, value: "12+", label: "Years Experience" },
    { icon: <Globe className="h-6 w-6 text-purple-600" />, value: "100+", label: "Expert Developers" },
  ];

  const currentSlide = slides[activeStep];
  const currentText = currentSlide.texts[activeTextIndex];

  return (
    <div className="relative w-full rounded-lg">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInWord {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-in-out;
        }
        .animate-fade-in-word {
          animation: fadeInWord 0.5s ease-in-out;
          display: inline-block;
        }
      `}</style>
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-10 rounded-lg"></div>

      {/* Slider Image */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            alt={`Slide ${index + 1}`}
            className={`w-full h-[500px] md:h-[600px] object-cover rounded-lg absolute transition-opacity duration-1000 ease-in-out ${
              activeStep === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      
      {/* Animated Text and Buttons Container */}
      <div className={`relative w-full h-[500px] md:h-[600px] z-20 flex flex-col justify-center p-4 md:px-24 ${
          currentSlide.align === 'left' ? 'items-start text-left' : 'items-center text-center'
        }`}>
        <div key={activeStep} className="animate-fade-in max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg leading-tight">
            {currentText.line1 && <span>{currentText.line1}<br/></span>}
            
            {currentText.line2 && (
              <span className="text-orange-400">
                <span key={`${activeTextIndex}-2`} className="animate-fade-in-word">
                  {currentText.line2}
                </span>
                {currentText.line3 && <br/>}
              </span>
            )}

            {currentText.line3 && <span className="inline-block mt-1 text-white">{currentText.line3}<br/></span>}

            {currentText.line4 && (
              <span className="text-orange-400">
                <span key={`${activeTextIndex}-4`} className="animate-fade-in-word">
                  {currentText.line4}
                </span>
              </span>
            )}
          </h1>
          
          <div className={`mt-8 flex flex-col sm:flex-row gap-4 ${
              currentSlide.align === 'left' ? 'justify-start' : 'justify-center'
            }`}>
            {currentSlide.buttons.map((button, index) => (
              <button
                key={index}
                className={`font-semibold py-2 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl text-base transform hover:scale-105 ${
                  button.style === 'primary'
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:shadow-amber-500/40'
                    : 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-800'
                }`}
              >
                {button.text}
              </button>
            ))}
          </div>
        </div>
      </div>


      {/* Left Arrow */}
      <button
        onClick={handleBack}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 z-30 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Right Arrow */}
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 z-30 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex space-x-2 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleDotClick(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === activeStep ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Stats Cards */}
      <div className="absolute inset-x-0 bottom-0 translate-y-[75%] z-30">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 text-center shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex justify-center mb-2">{stat.icon}</div>
              <div className="text-xl font-bold text-gray-800">{stat.value}</div>
              <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}






