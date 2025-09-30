export interface NavigationItem {
  name: string;
  href: string;
  children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
  {
    name: "Services",
    href: "/services",
    children: [
      { name: "Web Development", href: "/services#web-development" },
      { name: "Mobile Development", href: "/services#mobile-development" },
      { name: "Cloud & DevOps", href: "/services#cloud-devops" },
      { name: "Data & AI", href: "/services#data-ai" },
      { name: "UI/UX Design", href: "/services#ui-ux-design" },
      { name: "QA & Automation", href: "/services#qa-automation" }
    ]
  },
  {
    name: "About",
    href: "/about"
  },
  {
    name: "Case Studies", 
    href: "/case-studies"
  },
  {
    name: "Careers",
    href: "/careers"
  },
  {
    name: "Contact",
    href: "/contact"
  }
];