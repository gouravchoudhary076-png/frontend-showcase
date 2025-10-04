

import React from "react";
import Hero from "@/components/Services/LLM/Hero";
import Services from "@/components/Services/LLM/Services";
import Expertise from "@/components/Services/LLM/Expertise";
import CTA from "@/components/Services/LLM/CTA"; 



export default function ServicesPage() {
  return (
    <div className="p-8">
      <Hero />
      <Services />
      <Expertise />
      <CTA />
    
   
    </div>
  );
}
