// File path: src/app/industries/page.tsx

import React from 'react';

// Saare components ko import karein
import HeroSection from '@/components/Industries/Hero';
import IntroSection from '@/components/Industries/Intro';
import CtaSection from '@/components/Industries/CTA';
import ExtraServices from '@/components/Industries/Services';
import FAQ from '@/components/Industries/FAQ';

// (Contact Form aur Footer bhi import honge)

const IndustriesPage = () => {
  return (
    <main>
      {/* Saare components ko sahi order mein yahan rakhein */}
      <HeroSection />
      <IntroSection />
      <CtaSection />
      <ExtraServices />
      <FAQ />
     
      {/* (Baaki ke sections yahan aayenge) */}
    </main>
  );
};

export default IndustriesPage;