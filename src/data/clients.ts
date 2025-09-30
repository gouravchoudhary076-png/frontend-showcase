export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
  website?: string;
}

export const clients: Client[] = [
  {
    id: "techflow",
    name: "TechFlow Systems",
    logo: "/images/clients/techflow.svg",
    industry: "Technology"
  },
  {
    id: "financefirst",
    name: "FinanceFirst",
    logo: "/images/clients/financefirst.svg", 
    industry: "Fintech"
  },
  {
    id: "healthconnect",
    name: "HealthConnect",
    logo: "/images/clients/healthconnect.svg",
    industry: "Healthcare"
  },
  {
    id: "retailpro",
    name: "RetailPro",
    logo: "/images/clients/retailpro.svg",
    industry: "Retail"
  },
  {
    id: "logiflow",
    name: "LogiFlow",
    logo: "/images/clients/logiflow.svg",
    industry: "Logistics"
  },
  {
    id: "datasync",
    name: "DataSync",
    logo: "/images/clients/datasync.svg",
    industry: "SaaS"
  },
  {
    id: "energyplus",
    name: "EnergyPlus",
    logo: "/images/clients/energyplus.svg",
    industry: "Energy"
  },
  {
    id: "edutech",
    name: "EduTech Solutions",
    logo: "/images/clients/edutech.svg",
    industry: "Education"
  },
  {
    id: "mediahub",
    name: "MediaHub",
    logo: "/images/clients/mediahub.svg",
    industry: "Media"
  },
  {
    id: "cloudfirst",
    name: "CloudFirst",
    logo: "/images/clients/cloudfirst.svg",
    industry: "Technology"
  },
  {
    id: "autoflow",
    name: "AutoFlow",
    logo: "/images/clients/autoflow.svg",
    industry: "Automotive"
  },
  {
    id: "greentech",
    name: "GreenTech",
    logo: "/images/clients/greentech.svg",
    industry: "Sustainability"
  }
];