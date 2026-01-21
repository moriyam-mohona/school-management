import Image from 'next/image';
import Heading from '@/components/typography/Heading';

const SupportHero = () => {
  return (
    <section className="relative h-[400px]">
        <div className="absolute inset-0 z-0">
             <Image 
                src="https://images.unsplash.com/photo-1529156069898-1d9663777d40?q=80&w=2071&auto=format&fit=crop" 
                alt="Support Team" 
                fill
                className="object-cover object-top"
                priority
            />
             <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center max-w-[1440px] mx-auto px-6">
            <Heading level={1} className="text-white mb-2">Support</Heading>
            <Heading level={2} className="text-white text-xl md:text-2xl font-normal opacity-90">We're here to help</Heading>
        </div>
    </section>
  );
};

export default SupportHero;
