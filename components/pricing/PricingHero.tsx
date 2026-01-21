import Image from 'next/image';
import Heading from '@/components/typography/Heading';

const PricingHero = () => {
    return (
        <section className="bg-[#e6f7f5] py-20">
            <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div>
                    <Heading level={2} className="text-2xl font-bold text-gray-800 mb-2">In Room Delivery Service Pricing</Heading>
                    <Heading level={1} className="text-black mb-2">$48/<span className="text-lg font-normal text-gray-600">Item Received</span></Heading>
                    
                    <div className="space-y-2 mt-8 text-xs text-gray-500">
                        <p>Sign up in minutes</p>
                        <p>Select your location or school</p>
                        <p>Choose storage, shipping, or delivery</p>
                        <p>Get transparent pricing upfront</p>
                    </div>
                </div>

                {/* Image Content */}
                <div className="rounded-lg overflow-hidden shadow-lg relative h-[400px]">
                    {/* Placeholder image resembling the storage/delivery person packing */}
                    <Image 
                        src="https://images.unsplash.com/photo-1586769852044-692d6e3703f0?q=80&w=2070&auto=format&fit=crop" 
                        alt="Delivery Service" 
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default PricingHero;
