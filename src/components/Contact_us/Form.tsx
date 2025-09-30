"use client";
import React from 'react';

// Custom checkmark icon to match the image style
const CheckIcon = () => (
  <svg
    className="h-6 w-6 text-black flex-shrink-0"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.454-12.682a.75.75 0 011.04-.208z"
      clipRule="evenodd"
    />
  </svg>
);


export default function ContactFormSection() {
  return (
    // Main container with a slightly darker light blue background
    <div className="bg-sky-100 font-sans">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        
        {/* Left Side: Text Content */}
        <div className="pt-8">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-black leading-tight shadow-black/10 [text-shadow:0_2px_4px_var(--tw-shadow-color)]">
            Contact Our Team Of Experts-
          </h1>
          <p className="mt-6 text-lg text-slate-800">
            Have a specific query, or do you just want to learn more about our IT solutions? Drop us a message – we're here to help!
          </p>
          <p className="mt-4 text-lg text-slate-800">
            Embark on a journey of excellence with our offerings, ranging from robust cloud security, cutting-edge drone services, and enterprise App development to Business Intelligence services, we are here to elevate your organization's potential-
          </p>
          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3">
              <CheckIcon />
              <span className="text-slate-900 font-medium text-base">Tailored solutions to meet your unique business requirements</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckIcon />
              <span className="text-slate-900 font-medium text-base">Expert advice on technology strategies and solutions</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckIcon />
              <span className="text-slate-900 font-medium text-base">Innovate rapidly for your brand's meteoric rise</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckIcon />
              <span className="text-slate-900 font-medium text-base">Propel your business forward with our global team expertise</span>
            </li>
          </ul>
        </div>

        {/* Right Side: Form (Dark Theme) */}
        <div className="bg-slate-900 p-8 lg:p-10 rounded-2xl shadow-2xl shadow-slate-400/20">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to get started with your IT journey? lets Begin with the form</h2>
          <form className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input type="text" placeholder="First Name" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-white placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-sky-500 transition" />
              <input type="text" placeholder="Last Name" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-white placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-sky-500 transition" />
            </div>
            <input type="email" placeholder="Email" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-white placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-sky-500 transition" />
            <input type="tel" placeholder="Phone Number" className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-white placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-sky-500 transition" />
            <textarea placeholder="Your Message" rows={4} className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-white placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-sky-500 transition"></textarea>
            
            {/* Placeholder for reCAPTCHA */}
            <div className="flex items-center justify-between bg-slate-800 p-3 rounded-md border border-slate-700">
                <div className="flex items-center gap-4">
                    <div className="w-6 h-6 border-2 border-slate-600 rounded-sm"></div>
                    <span className="text-slate-300">I'm not a robot</span>
                </div>
                <div className="text-center">
                    <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-8 h-8 mx-auto"/>
                    <p className="text-xs text-slate-500 mt-1">reCAPTCHA</p>
                    <p className="text-xs text-slate-500">Privacy - Terms</p>
                </div>
            </div>

            <button type="submit" className="w-full bg-gradient-to-b from-slate-800 to-black text-white font-bold py-4 px-6 rounded-full hover:from-black hover:to-black transition-all duration-300 shadow-lg shadow-sky-500/20 hover:shadow-sky-400/40">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

