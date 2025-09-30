export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  specialties: string[];
  social: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: "alex-chen",
    name: "Alex Chen",
    role: "Founder & CEO",
    avatar: "/images/team/alex-chen.jpg",
    bio: "Former senior engineer at Google with 12+ years building scalable systems. Passionate about using technology to solve complex business problems.",
    specialties: ["Technical Strategy", "System Architecture", "Team Leadership", "Product Vision"],
    social: {
      linkedin: "#",
      twitter: "#"
    }
  },
  {
    id: "maya-patel",
    name: "Maya Patel",
    role: "Head of Engineering",
    avatar: "/images/team/maya-patel.jpg",
    bio: "Full-stack architect with expertise in cloud-native applications and microservices. Leads our technical delivery and engineering culture.",
    specialties: ["Cloud Architecture", "DevOps", "Full-Stack Development", "Technical Leadership"],
    social: {
      linkedin: "#",
      github: "#"
    }
  },
  {
    id: "david-kim",
    name: "David Kim",
    role: "Lead Mobile Developer",
    avatar: "/images/team/david-kim.jpg",
    bio: "Mobile-first developer with 8+ years creating iOS and Android apps. Expert in React Native and native platform development.",
    specialties: ["iOS Development", "Android Development", "React Native", "Mobile UX"],
    social: {
      linkedin: "#",
      github: "#"
    }
  },
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    role: "Head of Design",
    avatar: "/images/team/sarah-johnson.jpg",
    bio: "UX researcher and product designer focused on creating intuitive, accessible experiences. Former design lead at several successful startups.",
    specialties: ["User Research", "Product Design", "Design Systems", "Accessibility"],
    social: {
      linkedin: "#",
      twitter: "#"
    }
  },
  {
    id: "raj-singh",
    name: "Raj Singh",
    role: "Senior Data Engineer",
    avatar: "/images/team/raj-singh.jpg",
    bio: "ML engineer and data scientist with expertise in building production AI systems. PhD in Computer Science from Stanford.",
    specialties: ["Machine Learning", "Data Engineering", "AI/ML", "Python/TensorFlow"],
    social: {
      linkedin: "#",
      github: "#"
    }
  },
  {
    id: "emma-wilson",
    name: "Emma Wilson",
    role: "VP of Operations",
    avatar: "/images/team/emma-wilson.jpg",
    bio: "Operations leader with experience scaling tech teams from 10 to 100+. Expert in agile methodologies and client relationship management.",
    specialties: ["Operations Management", "Agile/Scrum", "Client Relations", "Team Scaling"],
    social: {
      linkedin: "#"
    }
  },
  {
    id: "carlos-rodriguez",
    name: "Carlos Rodriguez",
    role: "DevOps Engineer",
    avatar: "/images/team/carlos-rodriguez.jpg",
    bio: "Infrastructure specialist with deep expertise in cloud platforms and automation. Ensures our systems are secure, scalable, and reliable.",
    specialties: ["AWS/Azure", "Kubernetes", "CI/CD", "Infrastructure as Code"],
    social: {
      linkedin: "#",
      github: "#"
    }
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    role: "Senior QA Engineer",
    avatar: "/images/team/priya-sharma.jpg",
    bio: "Quality assurance expert with focus on test automation and performance testing. Ensures every release meets the highest standards.",
    specialties: ["Test Automation", "Performance Testing", "Quality Assurance", "Selenium/Cypress"],
    social: {
      linkedin: "#",
      github: "#"
    }
  }
];