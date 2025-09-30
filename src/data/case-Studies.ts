export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  image: string;
  description: string;
  problem: string;
  solution: string;
  results: string[];
  metrics: {
    metric: string;
    value: string;
    description: string;
  }[];
  technologies: string[];
  duration: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "fintech-platform",
    title: "Digital Banking Platform",
    client: "FinanceFirst",
    industry: "Fintech",
    image: "/images/case-studies/fintech.jpg",
    description: "Complete digital transformation of traditional banking services into a modern, mobile-first platform.",
    problem: "Legacy banking system couldn't support modern customer expectations for digital services and real-time transactions.",
    solution: "Built a cloud-native banking platform with microservices architecture, real-time processing, and mobile-first design.",
    results: [
      "Reduced transaction processing time from minutes to seconds",
      "Increased customer satisfaction by 45%",
      "Achieved 99.9% uptime reliability",
      "Onboarded 100K+ new customers in first quarter"
    ],
    metrics: [
      { metric: "Processing Time", value: "-95%", description: "Faster transaction processing" },
      { metric: "Customer Growth", value: "+150%", description: "New customer acquisition" },
      { metric: "Infrastructure Cost", value: "-38%", description: "Reduced operational costs" }
    ],
    technologies: ["React", "Node.js", "AWS", "PostgreSQL", "Redis"],
    duration: "8 months"
  },
  {
    id: "healthcare-app",
    title: "Telemedicine Mobile App",
    client: "HealthConnect",
    industry: "Healthcare",
    image: "/images/case-studies/healthcare.jpg",
    description: "HIPAA-compliant telemedicine platform connecting patients with healthcare providers remotely.",
    problem: "Healthcare provider needed to offer remote consultations during pandemic while maintaining compliance and security.",
    solution: "Developed secure mobile and web platform with video consultations, appointment scheduling, and medical records integration.",
    results: [
      "Enabled 10,000+ remote consultations monthly",
      "Reduced patient wait times by 60%",
      "Achieved HIPAA compliance certification",
      "Expanded service reach to rural areas"
    ],
    metrics: [
      { metric: "Consultations", value: "10K+", description: "Monthly remote consultations" },
      { metric: "Wait Time", value: "-60%", description: "Reduced patient waiting" },
      { metric: "Geographic Reach", value: "+200%", description: "Expanded service areas" }
    ],
    technologies: ["React Native", "Python", "AWS", "WebRTC", "MongoDB"],
    duration: "6 months"
  },
  {
    id: "ecommerce-optimization",
    title: "E-commerce Performance Optimization",
    client: "RetailPro",
    industry: "Retail",
    image: "/images/case-studies/ecommerce.jpg",
    description: "Complete overhaul of e-commerce platform to improve performance, conversion rates, and user experience.",
    problem: "Slow loading times and poor mobile experience resulting in high bounce rates and low conversion.",
    solution: "Rebuilt platform with modern tech stack, implemented CDN, optimized images, and enhanced mobile experience.",
    results: [
      "Improved page load speed by 70%",
      "Increased mobile conversion rate by 85%",
      "Reduced bounce rate by 40%",
      "Enhanced SEO rankings significantly"
    ],
    metrics: [
      { metric: "Page Speed", value: "+70%", description: "Faster loading times" },
      { metric: "Mobile Conversion", value: "+85%", description: "Better mobile experience" },
      { metric: "Revenue Growth", value: "+45%", description: "Increased online sales" }
    ],
    technologies: ["Next.js", "Shopify Plus", "Vercel", "Stripe", "Analytics"],
    duration: "4 months"
  },
  {
    id: "logistics-automation",
    title: "Supply Chain Automation",
    client: "LogiFlow",
    industry: "Logistics",
    image: "/images/case-studies/logistics.jpg",
    description: "AI-powered logistics platform for optimizing supply chain operations and reducing operational costs.",
    problem: "Manual processes causing delays, errors, and high operational costs in supply chain management.",
    solution: "Implemented AI-driven automation for route optimization, inventory management, and predictive analytics.",
    results: [
      "Reduced delivery times by 25%",
      "Decreased operational costs by 30%",
      "Improved inventory accuracy to 99.5%",
      "Automated 80% of manual processes"
    ],
    metrics: [
      { metric: "Delivery Time", value: "-25%", description: "Faster deliveries" },
      { metric: "Cost Reduction", value: "-30%", description: "Lower operational costs" },
      { metric: "Automation", value: "80%", description: "Processes automated" }
    ],
    technologies: ["Python", "TensorFlow", "AWS", "PostgreSQL", "Docker"],
    duration: "10 months"
  },
  {
    id: "saas-platform",
    title: "Enterprise SaaS Platform",
    client: "DataSync",
    industry: "SaaS",
    image: "/images/case-studies/saas.jpg",
    description: "Scalable multi-tenant SaaS platform for enterprise data synchronization and analytics.",
    problem: "Growing startup needed to scale their MVP to handle enterprise clients with complex requirements.",
    solution: "Architected scalable multi-tenant platform with advanced security, analytics, and integration capabilities.",
    results: [
      "Scaled to 50+ enterprise clients",
      "Achieved 99.99% uptime SLA",
      "Processed 1B+ data points daily",
      "Reduced customer onboarding time by 70%"
    ],
    metrics: [
      { metric: "Client Growth", value: "50+", description: "Enterprise customers" },
      { metric: "Data Processing", value: "1B+", description: "Daily data points" },
      { metric: "Onboarding Time", value: "-70%", description: "Faster client setup" }
    ],
    technologies: ["React", "Node.js", "Kubernetes", "PostgreSQL", "Redis"],
    duration: "12 months"
  }
];