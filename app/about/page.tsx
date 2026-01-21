import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AboutHero from '@/components/about/AboutHero';
import AboutIntro from '@/components/about/AboutIntro';
import PackingGuide from '@/components/about/PackingGuide';
import Sustainability from '@/components/about/Sustainability';
import CareersCTA from '@/components/about/CareersCTA';

export const metadata = {
  title: 'About Us - Storage Scholars',
  description: 'Learn about our mission to simplify student moving.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <AboutHero />
      <AboutIntro />
      <PackingGuide />
      <Sustainability />
      <CareersCTA />
      <Footer />
    </main>
  );
}
