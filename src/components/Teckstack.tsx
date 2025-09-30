"use client";

import { motion } from "framer-motion";

// Tech stack data
const llmTechStack = [
  { name: "OpenAI", logoUrl: "/gpt.png" },
  { name: "Anthropic Claude", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Anthropic" },
  { name: "LangChain", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=LangChain" },
  { name: "LlamaIndex", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=LlamaIndex" },
  { name: "vLLM", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=vLLM" },
  { name: "Mistral", logoUrl: "/Mistral.png" },
  { name: "Gemma", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Gemma" },
  { name: "DeepSpeed", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=DeepSpeed" },
];

const aiIntegrationStack = [
  { name: "Azure OpenAI", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Azure" },
  { name: "AWS Bedrock", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Bedrock" },
  { name: "Google Vertex AI", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=VertexAI" },
  { name: "ONNX", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=ONNX" },
  { name: "Triton Inference", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Triton" },
  { name: "Pinecone", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Pinecone" },
  { name: "Weaviate", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Weaviate" },
  { name: "ChromaDB", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=Chroma" },
  { name: "FAISS", logoUrl: "https://placehold.co/100x100/23B8AE/FFF?text=FAISS" },
];

// Reusable Tech Category Component with Framer Motion
const TechCategory = ({ title, technologies }) => {
  return (
    <motion.div
      className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-lg"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h3 className="text-xl font-bold text-teal-600 mb-6 text-center">{title}</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-8">
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.name}
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <img
              src={tech.logoUrl}
              alt={`${tech.name} logo`}
              className="h-14 w-14 sm:h-16 sm:w-16 object-contain hover:scale-110 transition-transform duration-300"
            />
            <p className="mt-2 text-sm sm:text-base text-gray-700 font-medium">{tech.name}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Main Component
export default function TechnologyStack() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Cutting-Edge Technologies & Expertise
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Leveraging the latest in AI, LLM, and cloud integrations to drive innovation and success for your business.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <TechCategory title="LLM Tech Stack" technologies={llmTechStack} key="llm-stack" />
          <TechCategory title="AI Integration & Deployment" technologies={aiIntegrationStack} key="ai-stack" />
        </div>

        {/* Optional Footer Note */}
        <motion.div
          className="mt-12 text-center text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>Expertise across Data, Cloud, and Enterprise Platforms included.</p>
        </motion.div>
      </div>
    </section>
  );
}
