export interface Job {
  id: string;
  title: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  salaryRange: string;
  tags: string[];
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  posted: string;
}

export const jobs: Job[] = [
  {
    id: "senior-react-developer",
    title: "Senior React Developer",
    location: "San Francisco, CA",
    type: "Full-time",
    salaryRange: "$120k - $160k",
    tags: ["React", "TypeScript", "Node.js", "Senior"],
    description: "We're looking for a senior React developer to join our growing team. You'll work on cutting-edge web applications for our enterprise clients and help mentor junior developers.",
    requirements: [
      "5+ years of React development experience",
      "Strong TypeScript and JavaScript skills",
      "Experience with Next.js and modern React patterns",
      "Knowledge of state management (Redux, Zustand)",
      "Experience with testing frameworks (Jest, React Testing Library)",
      "Familiarity with CI/CD pipelines and deployment processes"
    ],
    responsibilities: [
      "Develop and maintain React applications for enterprise clients",
      "Collaborate with design and backend teams to deliver features",
      "Write clean, maintainable, and well-tested code",
      "Mentor junior developers and contribute to code reviews",
      "Participate in architecture decisions and technical planning",
      "Stay up-to-date with latest React and frontend trends"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Health, dental, and vision insurance",
      "Flexible work arrangements and remote options",
      "Professional development budget",
      "Modern equipment and tools",
      "Collaborative and inclusive work environment"
    ],
    posted: "2024-01-15"
  },
  {
    id: "mobile-developer",
    title: "Mobile Developer (React Native)",
    location: "Remote",
    type: "Full-time",
    salaryRange: "$100k - $140k",
    tags: ["React Native", "Mobile", "iOS", "Android"],
    description: "Join our mobile team to build cross-platform applications for iOS and Android. You'll work on healthcare, fintech, and e-commerce applications.",
    requirements: [
      "3+ years of React Native development experience",
      "Experience with iOS and Android platform specifics",
      "Knowledge of native modules and platform APIs",
      "Understanding of mobile app deployment processes",
      "Experience with mobile testing frameworks",
      "Strong problem-solving and debugging skills"
    ],
    responsibilities: [
      "Develop cross-platform mobile applications using React Native",
      "Implement native modules when required",
      "Collaborate with design team to create pixel-perfect UIs",
      "Optimize app performance and user experience",
      "Handle app store submissions and updates",
      "Write comprehensive tests for mobile applications"
    ],
    benefits: [
      "Fully remote work arrangement",
      "Competitive salary and performance bonuses",
      "Comprehensive health benefits",
      "Equipment and home office stipend",
      "Learning and development opportunities",
      "Flexible time off policy"
    ],
    posted: "2024-01-10"
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salaryRange: "$110k - $150k",
    tags: ["AWS", "Kubernetes", "CI/CD", "Docker"],
    description: "We need a DevOps engineer to help scale our infrastructure and improve our deployment processes. You'll work with cutting-edge cloud technologies.",
    requirements: [
      "4+ years of DevOps or infrastructure experience",
      "Strong experience with AWS or Azure cloud platforms",
      "Expertise in containerization (Docker, Kubernetes)",
      "Experience with CI/CD pipelines (GitHub Actions, Jenkins)",
      "Knowledge of Infrastructure as Code (Terraform, CloudFormation)",
      "Understanding of security best practices and compliance"
    ],
    responsibilities: [
      "Design and maintain scalable cloud infrastructure",
      "Implement and improve CI/CD pipelines",
      "Monitor system performance and reliability",
      "Automate deployment and operational processes",
      "Ensure security and compliance standards",
      "Collaborate with development teams on infrastructure needs"
    ],
    benefits: [
      "Competitive salary with performance incentives",
      "Comprehensive benefits package",
      "Hybrid work model with flexible hours",
      "Professional certification support",
      "Conference and training opportunities",
      "Stock options and career growth paths"
    ],
    posted: "2024-01-08"
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    location: "New York, NY",
    type: "Full-time",
    salaryRange: "$90k - $120k",
    tags: ["UI/UX", "Figma", "Design Systems", "User Research"],
    description: "We're seeking a creative UI/UX designer to help create beautiful, intuitive user experiences for our client projects across various industries.",
    requirements: [
      "3+ years of UI/UX design experience",
      "Proficiency in design tools (Figma, Sketch, Adobe Creative Suite)",
      "Experience with design systems and component libraries",
      "Understanding of user research and usability testing",
      "Knowledge of front-end technologies (HTML, CSS, JavaScript basics)",
      "Strong portfolio showcasing web and mobile design work"
    ],
    responsibilities: [
      "Create user-centered designs for web and mobile applications",
      "Conduct user research and usability testing",
      "Develop and maintain design systems",
      "Collaborate with developers to ensure design implementation",
      "Present design concepts to clients and stakeholders",
      "Stay current with design trends and best practices"
    ],
    benefits: [
      "Creative and collaborative work environment",
      "Competitive salary and benefits",
      "Flexible work arrangements",
      "Design tool subscriptions and resources",
      "Conference attendance and skill development",
      "Opportunity to work on diverse, challenging projects"
    ],
    posted: "2024-01-05"
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    location: "Remote",
    type: "Contract",
    salaryRange: "$80 - $120/hour",
    tags: ["Python", "Machine Learning", "AI", "Data Analysis"],
    description: "Contract opportunity for an experienced data scientist to work on AI/ML projects for our enterprise clients. Perfect for someone looking for project-based work.",
    requirements: [
      "PhD or Master's in Data Science, Statistics, or related field",
      "5+ years of experience in data science and machine learning",
      "Proficiency in Python and ML libraries (scikit-learn, TensorFlow, PyTorch)",
      "Experience with data visualization tools and techniques",
      "Knowledge of cloud platforms and big data technologies",
      "Strong communication skills and ability to explain complex concepts"
    ],
    responsibilities: [
      "Develop machine learning models and algorithms",
      "Analyze large datasets to extract actionable insights",
      "Build predictive models and recommendation systems",
      "Collaborate with engineering teams on model deployment",
      "Present findings and recommendations to clients",
      "Stay updated with latest AI/ML research and techniques"
    ],
    benefits: [
      "Competitive hourly rate",
      "Flexible project-based work",
      "Opportunity to work with cutting-edge technology",
      "Remote work flexibility",
      "Potential for long-term engagement",
      "Professional development support"
    ],
    posted: "2024-01-03"
  }
];