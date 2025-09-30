"use client";

import { motion } from "framer-motion";

// --- Data Arrays ---
const mobileAppsStack = [
  { name: "React Native", logoUrl: "https://placehold.co/100x100/FFF/333?text=RN" },
  { name: "Flutter", logoUrl: "https://placehold.co/100x100/FFF/333?text=Flutter" },
  { name: "Android", logoUrl: "https://placehold.co/100x100/FFF/333?text=Android" },
  { name: "iOS", logoUrl: "https://placehold.co/100x100/FFF/333?text=iOS" },
];

const webFrontendStack = [
  { name: "React JS", logoUrl: "https://placehold.co/100x100/FFF/333?text=React" },
  { name: "Angular", logoUrl: "https://placehold.co/100x100/FFF/333?text=Angular" },
  { name: "Redux", logoUrl: "https://placehold.co/100x100/FFF/333?text=Redux" },
  { name: "TypeScript", logoUrl: "https://placehold.co/100x100/FFF/333?text=TS" },
  { name: "Bootstrap", logoUrl: "https://placehold.co/100x100/FFF/333?text=BS" },
  { name: "HTML", logoUrl: "https://placehold.co/100x100/FFF/333?text=HTML" },
  { name: "CSS", logoUrl: "https://placehold.co/100x100/FFF/333?text=CSS" },
];

const backendStack = [
  { name: "NodeJS", logoUrl: "https://placehold.co/100x100/FFF/333?text=Node" },
  { name: "Express.js", logoUrl: "https://placehold.co/100x100/FFF/333?text=Ex" },
  { name: "NestJS", logoUrl: "https://placehold.co/100x100/FFF/333?text=Nest" },
  { name: "Socket.io", logoUrl: "https://placehold.co/100x100/FFF/333?text=Socket" },
  { name: "Laravel", logoUrl: "https://placehold.co/100x100/FFF/333?text=Laravel" },
  { name: "Gosu", logoUrl: "https://placehold.co/100x100/FFF/333?text=Gs" },
];

// --- Reusable Component with Framer Motion ---
const TechCategory = ({ title, technologies }) => {
  return (
    <motion.div
      className="bg-gradient-to-b from-white to-[#f7fafc] p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200 h-full"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.2 }} // runs both scrolling down & up
      transition={{ duration: 0.6 }}
    >
      <motion.h3
        className="text-xl font-bold text-[#04364D] mb-6 text-center tracking-wide uppercase"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.name}
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <motion.img
              loading="lazy"
              src={tech.logoUrl}
              alt={`${tech.name} logo`}
              className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-lg"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <p className="mt-2 text-sm font-medium text-[#577583]">{tech.name}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// --- Main Component ---
export default function DevelopmentStackPro() {
  return (
    <section className="bg-[#B3C3C9]/10 py-16 sm:py-24 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#04364D] tracking-tight">
            Mobile, Web & Backend Expertise
          </h2>
          <p className="text-[#577583] mt-3 max-w-3xl mx-auto">
            We build modern, scalable, and secure mobile apps, web frontends, and backend solutions
            using industry-leading technologies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <TechCategory title="Mobile Apps" technologies={mobileAppsStack} />
          <TechCategory title="Web Frontend" technologies={webFrontendStack} />
          <TechCategory title="Backend" technologies={backendStack} />
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-[#04364D]">
            We builed <span className="text-orange-500">Solution</span> 
          </h2>
          {/* Add trusted company logos here */}
        </motion.div>
      </div>
    </section>
  );
}
