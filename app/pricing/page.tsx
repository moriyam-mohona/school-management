import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PricingHero from '@/components/pricing/PricingHero';
import PricingSection from '@/components/landing/PricingSection';
import PricingComparison from '@/components/pricing/PricingComparison';

export const metadata = {
  title: 'Pricing - Storage Scholars',
  description: 'Transparent pricing for student moving and storage.',
};

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PricingHero />
      <PricingSection />
      <div className="bg-white py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Students Store & Save</h2>
        {/* Reuse the landing page pricing tiers, maybe wrap in a container if needed */}
      </div>
      <PricingComparison />
      <Footer />
    </main>
  );
}
