import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Zap, Globe, Users, Cloud, CheckCircle, ArrowRight, Settings, TrendingUp, Heart, ShoppingCart, MessageSquare, BookOpen, Truck, LifeBuoy, Monitor, LayoutGrid, DollarSign, Activity, GitFork, Code, Handshake, Map, Star, GraduationCap, Server, Settings2, Shield, Gem, TrendingUp as TrendingUpIcon, Settings as SettingsIcon, Heart as HeartIcon, Cloud as CloudIcon, ShoppingCart as CartIcon, BarChart3, Receipt, Box, Gauge, Feather, Zap as ZapIcon, HardHat, Link, GitBranch, Terminal } from 'lucide-react';

// --- Placeholder Data & Constants ---
const PRIMARY_BLUE = '#00BCD4'; // A vibrant Cyan/Teal blue
const PRIMARY_GREEN = '#5AB93E'; // The bright green from the CTAs
const BG_GRAY = '#F7F7F7';

// --- Data for Section 3 (Salesforce Expertise) ---
const expertiseData = [
  { name: 'Sales Cloud', logo: 'https://placehold.co/100x100/00BCD4/ffffff?text=LOGO', color: '#00BCD4' },
  { name: 'Service Cloud', logo: 'https://placehold.co/100x100/FF69B4/ffffff?text=LOGO', color: '#FF69B4' },
  { name: 'Marketing Cloud', logo: 'https://placehold.co/100x100/FF8C00/ffffff?text=LOGO', color: '#FF8C00' },
  { name: 'Experience Cloud', logo: 'https://placehold.co/100x100/1E90FF/ffffff?text=LOGO', color: '#1E90FF' },
  { name: 'Platform', logo: 'https://placehold.co/100x100/8A2BE2/ffffff?text=LOGO', color: '#8A2BE2' },
  { name: 'Financial Services Cloud', logo: 'https://placehold.co/100x100/9370DB/ffffff?text=LOGO', color: '#9370DB' },
  { name: 'Mulesoft', logo: 'https://placehold.co/100x100/00BFFF/ffffff?text=LOGO', color: '#00BFFF' },
  { name: 'Einstein Analytics', logo: 'https://placehold.co/100x100/483D8B/ffffff?text=LOGO', color: '#483D8B' },
  { name: 'CPQ & Billing', logo: 'https://placehold.co/100x100/00CED1/ffffff?text=LOGO', color: '#00CED1' },
  { name: 'Tableau', logo: 'https://placehold.co/100x100/FF4500/ffffff?text=LOGO', color: '#FF4500' },
  { name: 'Integration', logo: 'https://placehold.co/100x100/ADD8E6/ffffff?text=LOGO', color: '#ADD8E6' },
  { name: 'Product Development', logo: 'https://placehold.co/100x100/800080/ffffff?text=LOGO', color: '#800080' },
  { name: 'AppExchange', logo: 'https://placehold.co/100x100/20B2AA/ffffff?text=LOGO', color: '#20B2AA' },
  { name: 'Nonprofit Success Pack', logo: 'https://placehold.co/100x100/FFA07A/ffffff?text=LOGO', color: '#FFA07A' },
  { name: 'Datorama', logo: 'https://placehold.co/100x100/4682B4/ffffff?text=LOGO', color: '#4682B4' },
  { name: 'Apex', logo: 'https://placehold.co/100x100/6A5ACD/ffffff?text=LOGO', color: '#6A5ACD' },
];

const industryData = [
  { name: 'Information Technology', img: 'https://placehold.co/400x250/00BCD4/ffffff?text=IT' },
  { name: 'Financial Services', img: 'https://placehold.co/400x250/5AB93E/ffffff?text=Finance' },
  { name: 'Retail & Consumer Goods', img: 'https://placehold.co/400x250/00BCD4/ffffff?text=Retail' },
  { name: 'High-Tech & Manufacturing', img: 'https://placehold.co/400x250/5AB93E/ffffff?text=Tech' },
  { name: 'Professional Services', img: 'https://placehold.co/400x250/00BCD4/ffffff?text=Corp+Services' },
  { name: 'Communication & Media', img: 'https://placehold.co/400x250/5AB93E/ffffff?text=Media' },
  { name: 'Healthcare & Life Sciences', img: 'https://placehold.co/400x250/00BCD4/ffffff?text=Health' },
  { name: 'Travel & Hospitality', img: 'https://placehold.co/400x250/5AB93E/ffffff?text=Travel' },
];

// --- Utility Components ---

const IndustryCard = ({ name, img }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
    <img src={img} alt={name} className="w-full h-32 object-cover" onError={(e) => e.target.src = 'https://placehold.co/400x250/cccccc/333333?text=Industry'} />
    <div className="p-4">
      <h3 className="text-base font-semibold text-gray-800 h-10 flex items-center">{name}</h3>
    </div>
  </div>
);

// Component for Section 3 Items (Now using custom logos/images)
const ExpertiseCircle = ({ name, logo }) => (
  <div className="flex flex-col items-center justify-start p-2 text-center space-y-3 group">
    <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-full border border-gray-200 transition-shadow duration-300 hover:shadow-lg relative overflow-hidden">
      <img src={logo} alt={`${name} Logo`} className="w-full h-full object-cover" onError={(e) => e.target.src = 'https://placehold.co/100x100/f0f0f0/333333?text=Logo'} />
    </div>
    <p className="text-xs sm:text-sm font-medium text-gray-700 leading-tight">{name}</p>
  </div>
);

// Component for Section 5 Items (Circular Card)
const CircularBenefitCard = ({ title, description, Icon }) => (
  <div className="flex flex-col items-center text-center space-y-4">
    <div className="w-32 h-32 md:w-40 md:h-40 flex flex-col items-center justify-center rounded-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 p-4 border-4 border-blue-500/10">
      <Icon size={40} className="text-blue-600 mb-2" />
      <h3 className="text-base font-bold text-gray-800 leading-tight">{title}</h3>
    </div>
    <p className="text-sm text-gray-600 max-w-xs">{description}</p>
  </div>
);

// Component for Section 2 Items
const ProcessBenefit = ({ Icon, title, color, alignment = 'left' }) => (
  <div className={`flex items-center space-x-4 w-full ${alignment === 'right' ? 'md:justify-end md:text-right md:space-x-reverse' : 'md:justify-start'}`}>
    {/* Icon with surrounding ring as seen in image */}
    <div className={`p-2 rounded-full border-2 border-dashed`} style={{ borderColor: color }}>
        <Icon size={24} style={{ color: color }} />
    </div>
    
    <div className={`flex-grow ${alignment === 'right' ? 'md:text-right' : 'md:text-left'}`}>
      <p className="text-sm font-medium text-gray-700 leading-snug">{title}</p>
    </div>
  </div>
);


// --- SECTION 6 SPECIFIC COMPONENTS & LOGIC ---

// Helper Component: Animated Step Arrow
const AnimatedStepArrow = ({ title, color, isLast, isVisible, index }) => {
  // Define the base clip path for a chevron
  const chevronClipPath = 'polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%, 15% 50%)';
  
  // Controls the animation state using Tailwind utility classes
  const classes = isVisible 
    ? "opacity-90 translate-x-0 scale-100" 
    : "opacity-0 translate-x-[-100px] scale-90"; // Start position for "shooting"
  
  return (
    <div className={`flex-1 min-w-[150px] relative group h-14 md:h-16 ${index > 0 ? 'md:-ml-4' : ''}`}> 
      
      <div 
           className={`flex items-center justify-center w-full h-full px-4 text-white font-bold transition-all duration-700 ease-out ${color} relative md:absolute top-0 left-0 right-0 z-10 ${classes}`}
           style={{ 
             clipPath: chevronClipPath,
             // Custom CSS transition delay based on index for the sequential effect
             transitionDelay: `${index * 150}ms` 
           }}
      >
        <span className="text-sm text-center leading-tight">{title}</span>
      </div>

      {isLast === false && (
        <div className="md:hidden h-2"></div> 
      )}
    </div>
  );
};

// Custom Hook for Intersection Observer 
const useIntersectionObserver = (ref, options) => {
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsIntersecting(true);
                observer.unobserve(ref.current);
            }
        }, options);

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, options]);

    return isIntersecting;
};

// Data for Section 6 Steps
const steps = [
    { title: 'Plan', color: 'bg-teal-500' },
    { title: 'Analyze', color: 'bg-blue-800' },
    { title: 'Design and Build', color: 'bg-cyan-600' },
    { title: 'Validate and Deploy', color: 'bg-lime-600' },
    { title: 'Ensure Ongoing Success', color: 'bg-teal-700' },
];

// --- MAIN APP COMPONENT ---
const App = () => {
  // Ref and state for Section 6 animation
  const sectionRef = useRef(null);
  const isFlowTriggered = useIntersectionObserver(sectionRef, { threshold: 0.1 }); 
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const animationRunOnce = useRef(false); 

  useEffect(() => {
    if (isFlowTriggered && !animationRunOnce.current) {
        animationRunOnce.current = true; 
        setActiveStepIndex(0); 
    }
  }, [isFlowTriggered]); 


  return (
    <div className="min-h-screen font-sans antialiased">
      
      {/* Navbar/Header REMOVED */}
      
      <div className="pt-0"> {/* Adjusted padding since header is gone */}

        {/* 1. Hero Section - Salesforce Consulting Banner */}
        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <div className="absolute inset-0 flex">
            {/* Blue Background with Text (Left Half) */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center p-8 md:p-12">
              <div className="text-white w-full max-w-lg text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                  Salesforce Consulting <span className="text-sm font-normal bg-white text-blue-600 px-2 py-1 rounded-full align-middle ml-2 shadow-md">(1)</span>
                </h1>
                <p className="text-lg font-light mb-6">
                  Transform your business with world-class Salesforce solutions.
                </p>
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

        {/* 2. Key Consulting Process Section - Client Success & Agile Delivery */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Canopus? <span className="text-sm font-normal text-white bg-blue-600 px-2 py-1 rounded-full align-middle ml-2 shadow-md">(2)</span></h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
              
              {/* Left Column - 3 Benefits */}
              <div className="flex flex-col items-start space-y-8 md:space-y-12">
                <ProcessBenefit 
                  Icon={Star} 
                  title="Best Expert Advice on Cloud based projects" 
                  color={PRIMARY_GREEN} 
                  alignment="left"
                />
                <ProcessBenefit 
                  Icon={Map} 
                  title="50+ Salesforce Project Delivered" 
                  color="#FF6347"
                  alignment="left"
                />
                <ProcessBenefit 
                  Icon={Handshake} 
                  title="12+ years of Experience" 
                  color="#00AEEF"
                  alignment="left"
                />
              </div>

              {/* Center Column - Image */}
              <div className="flex justify-center order-first md:order-none">
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                    {/* Blue circle background for the picture */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500 rounded-full"></div>
                    <img
                      src="https://placehold.co/400x400/D0D0D0/333333?text=Consulting+Team"
                      alt="Consulting Partners"
                      className="relative w-full h-full object-cover rounded-full shadow-xl"
                      style={{ transform: 'scale(0.85)', transformOrigin: 'center' }}
                      onError={(e) => e.target.src = 'https://placehold.co/400x400/D0D0D0/333333?text=Consulting+Team'}
                    />
                </div>
              </div>

              {/* Right Column - 3 Benefits */}
              <div className="flex flex-col items-end space-y-8 md:space-y-12 order-last md:order-none">
                <ProcessBenefit 
                  Icon={GraduationCap} 
                  title="Certified Salesforce Consultants" 
                  color={PRIMARY_GREEN} 
                  alignment="right"
                />
                <ProcessBenefit 
                  Icon={Shield} 
                  title="Certified Professional Project Managers" 
                  color="#8A2BE2"
                  alignment="right"
                />
                <ProcessBenefit 
                  Icon={Globe} 
                  title="15+ Countries Served" 
                  color="#00BCD4" 
                  alignment="right"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Salesforce Expertise Grid (UPDATED to use image logos) */}
        <section className="py-16" style={{ backgroundColor: BG_GRAY }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
              <span className="text-green-600">Salesforce</span> Expertise
            </h2>
            <div className="text-sm font-normal text-white bg-blue-600 px-2 py-1 rounded-full inline-block mb-12 shadow-md">
                (3)
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-4 gap-y-10 justify-items-center">
              {/* Now mapping the expertise data using the ExpertiseCircle component with image logos */}
              {expertiseData.map((item) => (
                <ExpertiseCircle key={item.name} name={item.name} logo={item.logo} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. CTA Banner 1 - Data Strategy (UPDATED with background image) */}
        <section className="py-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gray-800 opacity-90"></div>
          {/* Placeholder Background Image */}
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://placehold.co/1200x200/444444/ffffff?text=Data+Strategy+Background')" }}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-white relative z-10">
            <p className="text-xl sm:text-2xl font-semibold mb-4 md:mb-0 leading-relaxed">
              <span className="text-yellow-400">Wherever you are at your Data Strategy - </span> Consulting from <strong className="text-blue-400">Canopus Infosystems Comes to Rescue</strong> <span className="text-sm font-normal text-white bg-black px-2 py-1 rounded-full align-middle ml-2 shadow-md">(4)</span>
            </p>
            <button className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300">
              <span>Get Report</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        {/* 5. Why Choose Us Section (UPDATED with circular cards) */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Canopus Infosystems for Salesforce? <span className="text-sm font-normal text-white bg-blue-600 px-2 py-1 rounded-full align-middle ml-2 shadow-md">(5)</span></h2>
            <div className="grid md:grid-cols-4 gap-8 justify-items-center">
              <CircularBenefitCard
                title="Industry Experience"
                description="Deep knowledge across various industries to tailor solutions effectively."
                Icon={Briefcase}
              />
              <CircularBenefitCard
                title="Proven Methodology"
                description="A systematic and reliable approach ensures successful project delivery."
                Icon={Settings}
              />
              <CircularBenefitCard
                title="Certified Experts"
                description="Our team holds the highest level of Salesforce certifications."
                Icon={CheckCircle}
              />
              <CircularBenefitCard
                title="End-to-End Support"
                description="From initial strategy to post-go-live maintenance and optimization."
                Icon={LifeBuoy}
              />
            </div>
          </div>
        </section>

        {/* 6. Implementation Approach Timeline (AUTOMATIC ANIMATION ON SCROLL) */}
        <section ref={sectionRef} className="py-16 relative bg-gray-200">
          {/* Background Image for Section 6 */}
          <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://placehold.co/1200x400/000080/ffffff?text=Implementation+Approach+BG')" }}></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Approach to Salesforce Implementation <span className="text-sm font-normal text-white bg-blue-600 px-2 py-1 rounded-full align-middle ml-2 shadow-md">(6)</span></h2>
            
            <div className="flex flex-col md:flex-row justify-center items-center w-full space-y-4 md:space-y-0">
              {steps.map((step, index, array) => (
                <AnimatedStepArrow 
                    key={step.title} 
                    title={step.title} 
                    color={step.color}
                    isLast={index === array.length - 1} 
                    isVisible={activeStepIndex >= 0} 
                    index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 7. Industries We Have Been Helping */}
        <section className="py-16" style={{ backgroundColor: BG_GRAY }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Industries <span className="text-green-600">We Have Been Helping</span> <span className="text-sm font-normal text-white bg-blue-600 px-2 py-1 rounded-full align-middle ml-2 shadow-md">(7)</span></h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {industryData.map((item) => (
                <IndustryCard key={item.name} name={item.name} img={item.img} />
              ))}
            </div>
          </div>
        </section>

        {/* 8. CTA Banner 2 - Footer CTA */}
        <section className={`py-12`} style={{ backgroundColor: PRIMARY_GREEN }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-white">
            <p className="text-xl sm:text-2xl font-bold mb-4 md:mb-0">
              Let Canopus Infosystems assess where you are in your Salesforce journey <span className="text-sm font-normal text-white bg-black px-2 py-1 rounded-full align-middle ml-2 shadow-md">(8)</span>
            </p>
            <button className="bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors shadow-lg">
              Let's Connect
            </button>
          </div>
        </section>

        {/* 9. Footer - Removed as requested */}

      </div>
    </div>
  );
};

export default App;
