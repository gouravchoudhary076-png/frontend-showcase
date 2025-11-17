import React from 'react';
import { Award, CheckCheck, Handshake, Map, Ruler, UserCheck } from 'lucide-react';

/**
 * Helper component for displaying a single benefit point.
 * @param {object} props - Props for the component.
 * @param {string} props.text - The benefit description.
 * @param {React.Component} props.Icon - The Lucide icon component.
 * @param {string} props.iconColor - Tailwind color class for the icon (e.g., 'text-teal-600').
 * @param {boolean} props.isLeft - Determines alignment for desktop layout.
 */
const ProcessBenefit = ({ text, Icon, iconColor, isLeft }) => {
  return (
    <div className={`flex w-full md:w-5/12 my-4 ${isLeft ? 'justify-start md:pr-10' : 'justify-start md:pl-10 md:justify-end'}`}>
      <div className={`flex items-start space-x-4 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse md:space-x-reverse md:space-x-4'}`}>
        {/* Icon Container */}
        <div className="flex-shrink-0">
          <div className={`p-3 rounded-full border-2 ${iconColor.replace('text-', 'border-')}`}>
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>
        </div>
        {/* Text */}
        <div className={`text-gray-700 max-w-[120px] text-sm leading-snug ${isLeft ? 'text-left' : 'text-left md:text-right'}`}>
          {text}
        </div>
      </div>
    </div>
  );
};

const benefitsData = [
  // Corrected UserStar to UserCheck
  { text: 'Best Expert Advice on Cloud based projects', Icon: UserCheck, iconColor: 'text-teal-500', isLeft: true },
  { text: '50+ Salesforce Project Delivered', Icon: Ruler, iconColor: 'text-rose-500', isLeft: true },
  { text: '12+ years of Experience', Icon: Handshake, iconColor: 'text-sky-500', isLeft: true },
  { text: 'Certified Salesforce Consultants', Icon: CheckCheck, iconColor: 'text-lime-600', isLeft: false },
  { text: 'Certified Professional Project Managers', Icon: Award, iconColor: 'text-yellow-600', isLeft: false },
  { text: '15+ Countries Served', Icon: Map, iconColor: 'text-teal-800', isLeft: false },
];

/**
 * ConsultingBenefits Component (Section 2)
 * Shows key consulting benefits surrounding a central image.
 */
export default function ConsultingBenefits() {
  return (
    <section className="bg-gray-50 py-16 md:py-24 relative overflow-hidden" id="section-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
          Key Consulting Advantages <span className="text-base font-medium bg-teal-500 text-white px-3 py-1 rounded-full align-middle ml-2">(2)</span>
        </h2>
        
        {/* Content Grid */}
        <div className="flex flex-col md:flex-row items-center justify-center relative">
          
          {/* Left Benefits Column */}
          <div className="w-full md:w-5/12 flex flex-col items-center md:items-end">
            {benefitsData.filter(b => b.isLeft).map((benefit, index) => (
              <ProcessBenefit key={index} {...benefit} />
            ))}
          </div>

          {/* Central Image (Consulting Team) */}
          <div className="w-full md:w-2/12 flex justify-center py-8 md:py-0">
            <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
              {/* Blue circle background for image pop */}
              <div className="absolute inset-0 bg-blue-500 rounded-full transform scale-[1.1] opacity-75 blur-md" />
              <div className="absolute inset-0 bg-blue-500 rounded-full" />
              
              <img
                src="https://placehold.co/300x300/27272a/ffffff?text=Consulting+Team"
                alt="Consulting Team"
                className="relative z-10 w-full h-full object-cover rounded-full shadow-2xl"
                onError={(e) => e.target.src = 'https://placehold.co/300x300/27272a/ffffff?text=Consulting+Team'}
              />
            </div>
          </div>

          {/* Right Benefits Column */}
          <div className="w-full md:w-5/12 flex flex-col items-center md:items-start">
            {benefitsData.filter(b => !b.isLeft).map((benefit, index) => (
              <ProcessBenefit key={index} {...benefit} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
