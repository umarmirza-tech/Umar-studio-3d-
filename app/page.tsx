import Navbar from '@/components/Navbar';
import CursorGlow from '@/components/CursorGlow';
import HeroSection from '@/components/HeroSection';
import TrustSection from '@/components/TrustSection';
import ServicesSection from '@/components/ServicesSection';
import PortfolioSection from '@/components/PortfolioSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import PricingSection from '@/components/PricingSection';
import ProcessSection from '@/components/ProcessSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050507] text-white">
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseSection />
        <PricingSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
