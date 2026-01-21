import Image from 'next/image';
import Heading from '@/components/typography/Heading';

const HowItWorksHero = () => {
  return (
    <section className="relative h-[400px] flex items-center justify-center text-center text-white">
        {/* Background - Reusing a similar style/image to Schools hero but maybe different image if available */}
        <div className="absolute inset-0 z-0">
            <Image 
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop" 
                alt="Students walking" 
                fill
                className="object-cover"
                priority
            />
            <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 max-w-[1440px] px-6">
            <Heading level={1} className="font-bold text-white">How it work</Heading>
        </div>
    </section>
  );
};

export default HowItWorksHero;
