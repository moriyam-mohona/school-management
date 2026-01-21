import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HowItWorksHero from '@/components/how-it-works/HowItWorksHero';
import StepDetailed from '@/components/how-it-works/StepDetailed';

export const metadata = {
  title: 'How It Works - Storage Scholars',
  description: 'Simple 4-step process for student storage and moving.',
};

export default function HowItWorksPage() {
  const steps = [
    {
      step: 'Step 1',
      title: 'Book Your Service',
      description: 'Create an account and choose the service you need.',
      items: [
        'Sign up in minutes',
        'Select your location or school',
        'Choose storage, shipping, or delivery',
        'Get transparent pricing upfront'
      ],
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=2069&auto=format&fit=crop',
      isReversed: true
    },
    {
      step: 'Step 2',
      title: 'Pack & Prepare',
      description: 'Pack your belongings at your own pace—or let us help.',
      items: [
        'Use our packing guidelines',
        'Optional packing supplies available',
        'Label items for easy tracking',
        'Schedule a pickup date that works for you'
      ],
      image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=2070&auto=format&fit=crop', // Packing
      isReversed: false
    },
    {
      step: 'Step 3',
      title: 'Pickup & Secure Storage',
      description: 'We collect your items and store them safely.',
      items: [
        'Door-to-door pickup on your scheduled date',
        'Secure, climate-controlled storage',
        'Items handled and tracked with care',
        ''
      ],
      image: 'https://images.unsplash.com/photo-1577705998148-6da4f3963bc8?q=80&w=2070&auto=format&fit=crop', // Moving/Storage
      isReversed: true
    },
    {
      step: 'Step 4',
      title: "Deliver When You're Ready",
      description: 'Request delivery whenever you need your items back.',
      items: [
        'Schedule delivery through your dashboard',
        'Delivered to campus, home, or any address',
        'Fast, reliable, and hassle-free',
        ''
      ],
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop', // Delivery
      isReversed: false
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HowItWorksHero />
      <div className="flex flex-col">
        {steps.map((step, index) => (
          <StepDetailed key={index} {...step} />
        ))}
      </div>
      <Footer />
    </main>
  );
}
