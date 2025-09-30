"use client";

import React from "react";
import CallToAction from "@/components/Company/AboutUS/CallToAction";
import Leadership from "@/components/Company/AboutUS/Leadership";
import Badges from "@/components/Company/AboutUS/Badges";
import Mission from "@/components/Company/AboutUS/Mission";     
import WhoWeAre from "@/components/Company/AboutUS/WhoWeAre";
import CompanyValues from "@/components/Company/AboutUS/CompanyValue";
import Hero from "@/components//Hero";

export default function AboutUsPage() {
  return (
    <div className="p-8">
      <Hero />
      <Mission />
      <WhoWeAre />
      <CompanyValues />
      <Leadership />
      <Badges />
      <CallToAction />
    </div>
  );
}
