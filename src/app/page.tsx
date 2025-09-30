"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import Teckstack from "@/components/Teckstack";
import Teckstacktwo from "@/components/Teckstacktwo";
import Teckstackthree from "@/components/Techstackthree";
import Brandtrust from "@/components/Brandtrust";
import Capabilities from "@/components/Capabilities";
import FAQAccordian from "@/components/FAQAccordion";



export default function HomePage() {
  return (
    <>
      <Navbar />

      <Hero />
      <ServicesGrid />


      <Teckstack />

      <Teckstacktwo />

      <Teckstackthree />

      <Brandtrust />

      <Capabilities />

      <FAQAccordian />

    


    </>
  );
}
