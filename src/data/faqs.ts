export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: "what-services",
    question: "What services does Canora Tech offer?",
    answer: "We offer comprehensive IT services including web development, mobile app development, cloud & DevOps, data & AI solutions, UI/UX design, and QA & automation. Our team handles everything from initial consultation to deployment and ongoing maintenance.",
    category: "Services"
  },
  {
    id: "project-timeline",
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. Simple websites or mobile apps typically take 2-4 months, while complex enterprise applications can take 6-12 months. We provide detailed timelines during our initial consultation and keep you updated throughout the development process.",
    category: "Process"
  },
  {
    id: "technology-stack",
    question: "What technologies do you work with?",
    answer: "We work with modern technology stacks including React, Next.js, Node.js, Python, React Native, Flutter, AWS, Azure, Docker, Kubernetes, and many others. We choose the best technology for each project based on your specific requirements and goals.",
    category: "Technical"
  },
  {
    id: "pricing-model",
    question: "How do you price your projects?",
    answer: "We offer flexible pricing models including fixed-price projects, time & materials, and dedicated team arrangements. Pricing depends on project scope, complexity, timeline, and technology requirements. We provide detailed estimates after understanding your needs.",
    category: "Pricing"
  },
  {
    id: "project-management",
    question: "How do you manage projects and communication?",
    answer: "We use agile methodologies with regular sprint reviews and demos. You'll have access to project management tools, regular status updates, and direct communication with your dedicated project manager and development team throughout the project.",
    category: "Process"
  },
  {
    id: "post-launch-support",
    question: "Do you provide support after project completion?",
    answer: "Yes, we offer various support and maintenance packages including bug fixes, security updates, performance monitoring, and feature enhancements. We're committed to long-term partnerships and ensuring your solution continues to perform optimally.",
    category: "Support"
  },
  {
    id: "team-scaling",
    question: "Can you scale the team based on project needs?",
    answer: "Absolutely. We can quickly scale your dedicated team up or down based on project phases and requirements. Our flexible team structure allows us to add specialists when needed and optimize costs during different project stages.",
    category: "Team"
  },
  {
    id: "security-compliance",
    question: "How do you handle security and compliance requirements?",
    answer: "Security is built into our development process from day one. We follow industry best practices, conduct security audits, and ensure compliance with relevant standards like HIPAA, SOC 2, GDPR, and PCI DSS based on your industry requirements.",
    category: "Security"
  },
  {
    id: "quality-assurance",
    question: "What is your quality assurance process?",
    answer: "We implement comprehensive QA processes including automated testing, manual testing, code reviews, performance testing, and security testing. Every release goes through our rigorous quality gates before deployment to ensure reliability and performance.",
    category: "Quality"
  },
  {
    id: "getting-started",
    question: "How do we get started with a project?",
    answer: "Getting started is simple: reach out through our contact form or schedule a consultation call. We'll discuss your requirements, provide a detailed proposal with timeline and cost estimates, and once approved, we can begin development within 1-2 weeks.",
    category: "Process"
  }
];