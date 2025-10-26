import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SectionWrapper from "@/components/SectionWrapper";
import HowItWorks from "@/components/HowItWorks";
import FeaturedOpportunities from "@/components/FeaturedOpportunities";
import Services from "@/components/Services";
import TrustSection from "@/components/TrustSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <Hero />
      
      <SectionWrapper id="how-it-works" className="bg-gray-50">
        <HowItWorks />
      </SectionWrapper>
      
      <SectionWrapper id="opportunities">
        <FeaturedOpportunities />
      </SectionWrapper>
      
      <SectionWrapper id="services" className="bg-gray-50">
        <Services />
      </SectionWrapper>
      
      <SectionWrapper>
        <TrustSection />
      </SectionWrapper>
      
      <SectionWrapper id="about" className="bg-gray-50">
        <AboutSection />
      </SectionWrapper>
      
      <SectionWrapper id="contact">
        <CTASection />
      </SectionWrapper>
      
      <Footer />
    </div>
  );
}
