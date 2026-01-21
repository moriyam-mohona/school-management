import Image from 'next/image';

const AboutHero = () => {
  return (
    <section className="relative h-[400px]">
        {/* Background - Replace with team/group photo from design */}
        <div className="absolute inset-0 z-0">
             <Image 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                alt="About Us Group" 
                fill
                className="object-cover object-center"
                priority
            />
            {/* Optional Overlay to ensure text readability if needed, though design seems clear */}
             <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white">About Us</h1>
        </div>
    </section>
  );
};

export default AboutHero;
