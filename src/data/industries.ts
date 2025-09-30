export interface Industry {
  id: string;
  name: string;
  icon: string;
  description: string;
  services: string[];
  caseStudyCount: number;
}

export const industries: Industry[] = [
  {
    id: "saas",
    name: "SaaS & Technology",
    icon: "Cloud",
    description: "Scalable platforms and enterprise software solutions for technology companies.",
    services: ["Platform Development", "API Design", "Multi-tenant Architecture", "DevOps"],
    caseStudyCount: 12
  },
  {
    id: "fintech",
    name: "Fintech & Banking",
    icon: "CreditCard",
    description: "Secure, compliant financial technology solutions and digital banking platforms.",
    services: ["Digital Banking", "Payment Processing", "Compliance", "Security Audits"],
    caseStudyCount: 8
  },
  {
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    icon: "Heart",
    description: "HIPAA-compliant healthcare applications and patient management systems.",
    services: ["Telemedicine", "EHR Integration", "Medical Devices", "Data Analytics"],
    caseStudyCount: 6
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    icon: "ShoppingCart",
    description: "Modern e-commerce platforms and retail technology solutions.",
    services: ["E-commerce Development", "Inventory Management", "POS Systems", "Analytics"],
    caseStudyCount: 10
  },
  {
    id: "logistics",
    name: "Logistics & Supply Chain",
    icon: "Truck",
    description: "Smart logistics solutions and supply chain optimization platforms.",
    services: ["Route Optimization", "Warehouse Management", "Tracking Systems", "AI/ML"],
    caseStudyCount: 7
  },
  {
    id: "education",
    name: "Education & EdTech",
    icon: "GraduationCap",
    description: "Learning management systems and educational technology platforms.",
    services: ["LMS Development", "Student Portals", "Assessment Tools", "Mobile Learning"],
    caseStudyCount: 5
  },
  {
    id: "media",
    name: "Media & Entertainment",
    icon: "Film",
    description: "Content management and digital media distribution platforms.",
    services: ["CMS Development", "Video Streaming", "Content Delivery", "Mobile Apps"],
    caseStudyCount: 4
  },
  {
    id: "energy",
    name: "Energy & Utilities",
    icon: "Zap",
    description: "Smart grid solutions and energy management systems.",
    services: ["IoT Platforms", "Smart Meters", "Energy Analytics", "Grid Management"],
    caseStudyCount: 3
  }
];