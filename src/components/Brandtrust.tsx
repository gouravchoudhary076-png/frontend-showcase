"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const companies = [
  { name: 'Quantcast', logo: 'https://cdn.worldvectorlogo.com/logos/quantcast.svg' },
  { name: 'Dedrone', logo: 'https://images.crunchbase.com/image/upload/c_lpad,h_170,w_170,f_auto,b_white,q_auto:eco,dpr_1/v1486994751/pco42k4y5ys0wefmszgc.png' },
  { name: 'Verizon', logo: 'https://cdn.worldvectorlogo.com/logos/verizon-2015.svg' },
  { name: 'UNOC', logo: 'https://unoc.co.ug/wp-content/uploads/2020/02/UNOC-Logo-High-Resolution-copy-300x176.jpg' },
  { name: 'Crave Retail', logo: 'https://images.crunchbase.com/image/upload/c_lpad,h_170,w_170,f_auto,b_white,q_auto:eco,dpr_1/pwe75qc5x2r3y4klifjq' },
  { name: 'Apex Global', logo: 'https://images.crunchbase.com/image/upload/c_lpad,h_170,w_170,f_auto,b_white,q_auto:eco,dpr_1/v1475742911/mtb2ewx2n1lfhpzmxrfp.png' },
  { name: 'Symptomate', logo: 'https://cdn.worldvectorlogo.com/logos/symptomate.svg' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
  { name: 'Anwar DI', logo: '/AWS.png' },
];

const WavyUnderline = () => (
  <svg
    className="absolute left-0 -bottom-1.5 w-full h-auto"
    width="153"
    height="10"
    viewBox="0 0 153 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1.5 5.148C11.3333 1.98133 31.5 -1.52033 49 3.148C70.6 8.548 89.8333 8.148 102 6.148C114.167 4.148 132.333 2.148 151.5 5.148"
      stroke="#F97316"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const TrustedBy = () => {
  const { ref, inView } = useInView({ threshold: 0.2 }); // <-- removed triggerOnce

  const logoVariants = {
    hidden: { opacity: 0, y: -50, scale: 0.5 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { delay: i * 0.15, type: "spring", stiffness: 120 },
    }),
    hover: { scale: 1.2, transition: { type: "spring", stiffness: 300 } },
  };

  return (
    <div ref={ref} className="bg-[#F3E7DA] py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight relative inline-block">
            We Are{" "}
            <span className="relative inline-block text-orange-500">
              Trusted
              <WavyUnderline />
            </span>{" "}
            By
          </h2>
        </div>

        <div className="mt-14 relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-12 items-center">
            {companies.map((company, i) => (
              <motion.div
                key={i} // use index to avoid duplicate key issue
                custom={i}
                initial="hidden"
                animate={inView ? "visible" : "hidden"} // animate based on inView every time
                whileHover="hover"
                variants={logoVariants}
                className="flex justify-center items-center"
              >
                <img
                  className="max-h-12 w-auto cursor-pointer"
                  src={company.logo}
                  alt={company.name}
                  onError={(e) => {
                    e.currentTarget.src = `https://placehold.co/150x50/f0f0f0/333?text=Logo`;
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full">
        <TrustedBy />
      </div>
    </div>
  );
}
