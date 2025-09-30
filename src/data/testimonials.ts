export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "sarah-chen",
    name: "Sarah Chen",
    role: "CTO",
    company: "FinanceFirst",
    avatar: "/images/team/avatar-1.jpg",
    quote: "Canora Tech transformed our legacy banking system into a modern, scalable platform. Their expertise in fintech and attention to security details was exceptional.",
    rating: 5
  },
  {
    id: "michael-rodriguez",
    name: "Michael Rodriguez", 
    role: "VP of Engineering",
    company: "HealthConnect",
    avatar: "/images/team/avatar-2.jpg",
    quote: "The telemedicine platform they built exceeded our expectations. HIPAA compliance, excellent UX, and rock-solid reliability. Our patients love it.",
    rating: 5
  },
  {
    id: "david-kim",
    name: "David Kim",
    role: "Founder & CEO",
    company: "RetailPro",
    avatar: "/images/team/avatar-3.jpg",
    quote: "Our e-commerce conversion rates increased by 85% after the platform optimization. The team's focus on performance and mobile experience was game-changing.",
    rating: 5
  },
  {
    id: "emily-watson",
    name: "Emily Watson",
    role: "Head of Operations",
    company: "LogiFlow",
    avatar: "/images/team/avatar-4.jpg",
    quote: "The AI-powered logistics solution reduced our operational costs by 30%. The predictive analytics feature has been incredibly valuable for planning.",
    rating: 5
  },
  {
    id: "james-thompson",
    name: "James Thompson",
    role: "Product Director",
    company: "DataSync",
    avatar: "/images/team/avatar-5.jpg",
    quote: "Canora Tech helped us scale from startup to enterprise. Their multi-tenant architecture handles our biggest clients seamlessly. Outstanding technical depth.",
    rating: 5
  },
  {
    id: "lisa-park",
    name: "Lisa Park",
    role: "Digital Innovation Lead",
    company: "TechFlow Systems",
    avatar: "/images/team/avatar-6.jpg",
    quote: "Working with Canora Tech felt like having an extension of our own team. Their communication, technical skills, and delivery speed were all top-notch.",
    rating: 5
  }
];