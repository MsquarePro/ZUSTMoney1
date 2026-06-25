import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

import TrustStatsBar from "@/components/home/TrustStatsBar";
import ProductCards from "@/components/home/ProductCards";
import HowItWorks from "@/components/home/HowItWorks";
import LenderLogoStrip from "@/components/home/LenderLogoStrip";
import EmiCalculator from "@/components/home/EmiCalculator";
import Testimonials from "@/components/home/Testimonials";
import FaqAccordion from "@/components/home/FaqAccordion";
import CtaBanner from "@/components/home/CtaBanner";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustStatsBar />
        <ProductCards />
        <HowItWorks />
        <LenderLogoStrip />
        <EmiCalculator />
        <Testimonials />
        <FaqAccordion />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
