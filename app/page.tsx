import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SocialProof from "../components/SocialProof";
import ContentPreview from "../components/ContentPreview";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Faq from "../components/Faq";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      {/* Navigation overlay */}
      <Navbar />

      <main className="flex-1 flex flex-col min-h-screen w-full relative">
        {/* Semantic sections */}
        <Hero />
        
        <SocialProof />
        
        <ContentPreview />
        
        {/* Subtle separator */}
        <div className="h-2 w-full bg-[#232323]" />
        
        <Features />
        
        {/* Subtle separator */}
        <div className="h-2 w-full bg-[#232323]" />
        
        <Pricing />
        
        {/* Subtle separator */}
        <div className="h-2 w-full bg-[#232323]" />
        
        <Faq />
        
        {/* Call to action repeated at bottom */}
        <CallToAction />
      </main>

      <Footer />
    </>
  );
}
