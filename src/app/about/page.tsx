import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import WhyZustMoney from "@/components/about/WhyZustMoney";
import NumbersCounter from "@/components/about/NumbersCounter";
import LenderPartnersStrip from "@/components/about/LenderPartnersStrip";
import AwardsSection from "@/components/about/AwardsSection";
import ContactUs from "@/components/about/ContactUs";
import CtaBanner from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "About Us | Zust Money — India's Trusted Loan Marketplace",
  description:
    "Learn about Zust Money's mission to make borrowing simple and fair for every Indian. Meet our team, our story, and our 95+ lender partners.",
  openGraph: {
    title: "About Zust Money",
    description:
      "India's trusted loan marketplace. ₹12,400 Cr disbursed. 2.1M+ customers. 95+ lenders.",
    url: "https://zustmoney.in/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <AboutHero />
        <OurStory />
        <WhyZustMoney />
        <NumbersCounter />
        <LenderPartnersStrip />
        <AwardsSection />
        <ContactUs />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
