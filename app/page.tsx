import { client } from "@/lib/sanity.client";
import { homeQuery, programsQuery } from "@/lib/sanity.queries";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Container from "@/app/components/Container";
import SectionHeading from "@/app/components/SectionHeading";
import ProgramCard from "@/app/components/ProgramCard";
import Hero from "@//app/components/Hero";
import AboutSection from "@/app/components/AboutSection";
import MissionSection from "@/app/components/MissionSection";
import HowToHelpSection from "@/app/components/HowToHelpSection";
import CallToActionSection from "@/app/components/CallToActionSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      <Navbar />
      <Hero />
      <AboutSection />
      <MissionSection />
      <HowToHelpSection />
      <CallToActionSection />
      <Footer />
    </div>
  );
}