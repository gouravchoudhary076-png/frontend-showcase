"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// --- Data Arrays ---
const dataStack = [
  { name: "MongoDB", logoUrl: "https://placehold.co/100x100/FFF/333?text=Mongo" },
  { name: "PostgreSQL", logoUrl: "https://placehold.co/100x100/FFF/333?text=Postgre" },
  { name: "MySQL", logoUrl: "https://placehold.co/100x100/FFF/333?text=MySQL" },
  { name: "MariaDB", logoUrl: "https://placehold.co/100x100/FFF/333?text=MariaDB" },
  { name: "Data Studio", logoUrl: "https://placehold.co/100x100/FFF/333?text=DataSt" },
  { name: "Tableau", logoUrl: "https://placehold.co/100x100/FFF/333?text=Tableau" },
  { name: "Data Lake", logoUrl: "https://placehold.co/100x100/FFF/333?text=Lake" },
  { name: "Redshift", logoUrl: "https://placehold.co/100x100/FFF/333?text=Redshift" },
  { name: "Power BI", logoUrl: "https://placehold.co/100x100/FFF/333?text=PowerBI" },
];

const cloudStack = [
  { name: "AWS", logoUrl: "https://placehold.co/100x100/FFF/333?text=AWS" },
  { name: "Google Cloud", logoUrl: "https://placehold.co/100x100/FFF/333?text=GCP" },
  { name: "Azure", logoUrl: "https://placehold.co/100x100/FFF/333?text=Azure" },
  { name: "Jenkins", logoUrl: "https://placehold.co/100x100/FFF/333?text=Jenkins" },
  { name: "Kubernetes", logoUrl: "https://placehold.co/100x100/FFF/333?text=K8s" },
  { name: "Snowflake", logoUrl: "https://placehold.co/100x100/FFF/333?text=Snow" },
  { name: "Github", logoUrl: "https://placehold.co/100x100/FFF/333?text=GitHub" },
  { name: "Docker", logoUrl: "https://placehold.co/100x100/FFF/333?text=Docker" },
];

const enterpriseStack = [
  { name: "Guidewire", logoUrl: "https://placehold.co/100x100/FFF/333?text=Guide" },
  { name: "Salesforce", logoUrl: "https://placehold.co/100x100/FFF/333?text=SF" },
  { name: "SAP", logoUrl: "https://placehold.co/100x100/FFF/333?text=SAP" },
  { name: "Oracle", logoUrl: "https://placehold.co/100x100/FFF/333?text=Oracle" },
  { name: "Workday", logoUrl: "https://placehold.co/100x100/FFF/333?text=Workday" },
  { name: "ZOHO", logoUrl: "https://placehold.co/100x100/FFF/333?text=ZOHO" },
  { name: "ServiceNow", logoUrl: "https://placehold.co/100x100/FFF/333?text=Service" },
];

// --- Animation Variants ---
const columnVariants = {
  hidden: (colIndex: number) => {
    if (colIndex === 0) return { opacity: 0, y: 40 };
    if (colIndex === 1) return { opacity: 0, x: -60, y: -40 };
    if (colIndex === 2) return { opacity: 0, x: -60, y: -40 };
    return {};
  },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 1 } },
};

// --- Tech Category Component ---
const TechCategory = ({ title, technologies }) => {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200 h-full"
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }} // triggers both scroll down/up
    >
      <motion.h3
        className="text-xl font-bold text-[#04364D] mb-6 text-center uppercase tracking-wide"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h3>

      <div className="grid grid-cols-3 gap-x-4 gap-y-8">
        {[0, 1, 2].map((colIndex) => (
          <motion.div
            key={colIndex}
            custom={colIndex}
            variants={columnVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{
              delay: colIndex * 0.6,
              staggerChildren: 0.2,
            }}
            className="flex flex-col items-center space-y-8"
          >
            {technologies
              .filter((_, i) => i % 3 === colIndex)
              .map((tech) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.img
                    src={tech.logoUrl}
                    alt={`${tech.name} logo`}
                    className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-lg shadow-md"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  />
                  <p className="mt-2 text-sm font-medium text-[#577583]">{tech.name}</p>
                </motion.div>
              ))}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// --- Main Component ---
export default function AdditionalTechStackPro() {
  return (
   <section className="bg-[#B3C3C9]/10 py-16 sm:py-24 font-inter mt-16 sm:mt-24">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      className="text-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl sm:text-4xl font-extrabold text-[#04364D] tracking-tight">
        Data, Cloud & Enterprise Expertise
      </h2>
      <p className="text-[#577583] mt-3 max-w-3xl mx-auto">
        We specialize in delivering modern, scalable, and secure solutions
        across Data, Cloud, and Enterprise platforms using cutting-edge
        technologies.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <TechCategory title="Data Stack" technologies={dataStack} />
      <TechCategory title="Cloud Platforms" technologies={cloudStack} />
      <TechCategory title="Enterprise Platforms" technologies={enterpriseStack} />
    </div>
  </div>
</section>

  );
}
