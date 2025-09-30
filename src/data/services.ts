import { Code, Smartphone, Cloud, Database, Palette, Bug } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  benefits: string[];
}

export const services: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Ship reliable web applications with modern frameworks and best practices. From MVPs to enterprise platforms.",
    icon: "Code",
    image: "/images/services/web-dev.jpg",
    features: ["React/Vue/Angular", "Node.js/Python", "API Development", "Performance Optimization"],
    benefits: ["Faster time to market", "Scalable architecture", "SEO optimized", "Mobile responsive"]
  },
  {
    id: "mobile-development",
    title: "Mobile Development",
    description: "Build native and cross-platform mobile apps that users love. iOS, Android, and React Native expertise.",
    icon: "Smartphone",
    image: "/images/services/mobile-dev.jpg",
    features: ["Native iOS/Android", "React Native", "Flutter", "App Store Optimization"],
    benefits: ["Cross-platform reach", "Native performance", "Offline capability", "Push notifications"]
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Automate delivery with CI/CD pipelines and scale seamlessly with cloud-native architecture.",
    icon: "Cloud",
    image: "/images/services/cloud-devops.jpg",
    features: ["AWS/Azure/GCP", "Docker/Kubernetes", "CI/CD Pipelines", "Infrastructure as Code"],
    benefits: ["99.9% uptime", "Auto-scaling", "Cost optimization", "Security compliance"]
  },
  {
    id: "data-ai",
    title: "Data & AI",
    description: "Transform data into insights with machine learning, analytics, and intelligent automation solutions.",
    icon: "Database",
    image: "/images/services/data-ai.jpg",
    features: ["Machine Learning", "Data Analytics", "Business Intelligence", "Process Automation"],
    benefits: ["Data-driven decisions", "Predictive insights", "Operational efficiency", "Competitive advantage"]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Create intuitive user experiences that drive engagement and conversion through research-driven design.",
    icon: "Palette",
    image: "/images/services/ui-ux.jpg",
    features: ["User Research", "Prototyping", "Design Systems", "Usability Testing"],
    benefits: ["Higher conversion", "Better user satisfaction", "Brand consistency", "Accessibility compliance"]
  },
  {
    id: "qa-automation",
    title: "QA & Automation",
    description: "Ensure quality with comprehensive testing strategies and automated testing frameworks.",
    icon: "Bug",
    image: "/images/services/qa-automation.jpg",
    features: ["Test Automation", "Performance Testing", "Security Testing", "Quality Assurance"],
    benefits: ["Faster releases", "Reduced bugs", "Better reliability", "Cost savings"]
  }
];