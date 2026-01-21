import Image from 'next/image';

const SchoolHero = () => {
    return (
        <section className="relative h-[400px] flex items-center justify-center text-center text-white">
             {/* Background Image */}
             <div className="absolute inset-0 z-0">
                <Image 
                    src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
                    alt="University Campus" 
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            <div className="relative z-10 max-w-4xl px-6">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">A Custom-Tailored Moving Experience</h1>
            </div>
        </section>
    );
};

export default SchoolHero;
