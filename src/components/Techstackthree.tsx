"use client";

import { motion } from "framer-motion";

// --- Data Arrays ---
const mobileAppsStack = [
  { name: "React Native", logoUrl: "/react_border.png" },
  { name: "Flutter", logoUrl: "/flutter.png" },
  { name: "Android", logoUrl: "/android.png" },
  { name: "iOS", logoUrl: "/ios.png" },
];

const webFrontendStack = [
  { name: "React JS", logoUrl: "/reactjs.png" },
  { name: "Angular", logoUrl: "/angular.png" },
  { name: "Redux", logoUrl: "/redux.png" },
  { name: "TypeScript", logoUrl: "/typescript.png" },
  { name: "Bootstrap", logoUrl: "/bootstrap.png" },
  { name: "HTML", logoUrl: "/html.png" },
  { name: "CSS", logoUrl: "/css.png" },
];

const backendStack = [
  { name: "NodeJS", logoUrl: "/nodejs.png" },
  { name: "Express.js", logoUrl: "/expressjs.png" },
  { name: "NestJS", logoUrl: "/nestjs.png" },
  { name: "Socket.io", logoUrl: "/socketio.png" },
  { name: "Laravel", logoUrl: "/laravel.png" },
  { name: "Gosu", logoUrl: "/gosu.png" },
];

// --- Reusable Component with Framer Motion ---
const TechCategory = ({
  title,
  technologies,
}: {
  title: string;
  technologies: { name: string; logoUrl: string }[];
}) => {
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
