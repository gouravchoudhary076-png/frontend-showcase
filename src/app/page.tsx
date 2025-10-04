
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import Teckstack from "@/components/Teckstack";
import Teckstacktwo from "@/components/Teckstacktwo";
import Teckstackthree from "@/components/Techstackthree";
import Brandtrust from "@/components/Brandtrust";
import Capabilities from "@/components/Capabilities";
import FAQAccordian from "@/components/FAQAccordion";
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'ZennoSquad | SAAS, Java, Spring Boot, Cloud & LLM Solutions',
  description: 'ZennoSquad offers expert SAAS development services leveraging Java, Spring Boot, Cloud technologies, and cutting-edge LLM solutions to build scalable and intelligent applications.',
  keywords: ['SAAS', 'Java', 'Spring Boot', 'Cloud', 'LLM', 'software development', 'ZennoSquad', 'tech solutions', 'enterprise software'],
};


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
