import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/landing/Hero';
import SchoolsGrid from '@/components/landing/SchoolsGrid';
import HowItWorks from '@/components/landing/HowItWorks';
import PassionSection from '@/components/landing/PassionSection';
import PricingSection from '@/components/landing/PricingSection';
import FAQSection from '@/components/landing/FAQSection';
import SupportSection from '@/components/landing/SupportSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <SchoolsGrid />
      <HowItWorks />
      <PassionSection />
      <PricingSection />
      <FAQSection />
      <SupportSection />
      <Footer />
    </main>
  );
}
