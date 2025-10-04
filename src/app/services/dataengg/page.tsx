import IndustriesPage from "@/app/industries/page";
import React from "react";
import Hero from "@/components/Services/DataEngg/Hero";
import Benifits from "@/components/Services/DataEngg/Benifits";
import Industries from "@/components/Services/DataEngg/Industries";
import CTA from "@/components/Services/DataEngg/CTA";

export default function ServicesPage() {
  return (
   
    <div className="p-8">
        <Hero />
        <CTA />
        <Benifits />
        <Industries />

        </div>
  )
};