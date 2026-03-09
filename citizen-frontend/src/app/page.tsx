import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ServiceCards from "@/components/landing/ServiceCards";
import CategoriesSection from "@/components/landing/CategoriesSection";
import HowItWorks from "@/components/landing/HowItWorks";
import StatsSection from "@/components/landing/StatsSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/layout/Footer";

export default function Home() {

  return (
    <main className="bg-gray-50">

      <Navbar />

      <HeroSection />

      <ServiceCards />

      <CategoriesSection />

      <HowItWorks />

      <StatsSection />

      <FeaturesSection />

      <Footer />

    </main>
  );
}