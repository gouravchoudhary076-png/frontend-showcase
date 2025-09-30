"use client";

import React from "react";
import Hero from "@/components/Services/Business/Hero";
import Features from "@/components/Services/Business/Features";
import Approach from "@/components/Services/Business/Approach";
import CTA from "@/components/Services/Business/CTA";

export default function ServicesPage() {
  return (
    <div className="p-8">
      <Hero />
      <Features />
      <Approach />
      <CTA />
   
    </div>
  );
}
