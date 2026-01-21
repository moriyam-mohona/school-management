import Image from 'next/image';
import Heading from '@/components/typography/Heading';

const PassionSection = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image - Placeholder used, replace with actual image */}
      <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
            alt="Students Studying" 
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div> {/* Overlay */}
      </div>
      
      <div className="relative z-10 max-w-[1440px] px-6 mx-auto">
        <Heading level={2} className="text-[#36cfc9] mb-4">Our Passion</Heading>
        <Heading level={3} className="text-xl font-semibold mb-8 uppercase tracking-wider text-white">Do Common Things Uncommonly Well</Heading>
        <p className="text-gray-200 text-lg leading-relaxed max-w-4xl mx-auto">
          Imagine a chaos free move-out week with less traffic and happier students. Traditional moving and storage vendors struggle with damage accountability, inventory management, and communication. What if the student moving experience could be done so well, that it becomes something families rave about. Meet Storage Scholars. Since 2017, we've moved thousands of happy students and hold a 4.8 star satisfaction rating. Students everywhere are telling us that we've solved this common storage problem, uncommonly well.
        </p>
      </div>
    </section>
  );
};

export default PassionSection;
