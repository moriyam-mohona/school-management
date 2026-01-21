import Image from 'next/image';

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
        
        <div className="relative z-10 h-full flex items-center justify-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white">Support</h1>
        </div>
    </section>
  );
};

export default SupportHero;
