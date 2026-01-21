import Image from 'next/image';
import { EnvironmentOutlined } from '@ant-design/icons';
import Heading from '@/components/typography/Heading';

const Sustainability = () => {
  return (
    <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row gap-12 items-center">
            
            {/* Image */}
            <div className="flex-1 w-full">
                 <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] relative">
                     <Image 
                        src="https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?q=80&w=1974&auto=format&fit=crop" 
                        alt="Sustainability" 
                        fill
                        className="object-cover"
                     />
                 </div>
            </div>

            {/* Text Content */}
            <div className="flex-1">
                <Heading level={2} className="text-3xl font-bold mb-2">Sustainability</Heading>
                <h3 className="text-sm font-bold text-gray-800 mb-6 uppercase tracking-wider">Commitment to a Greener Future</h3>
                <p className="text-gray-600 mb-8">
                    Sustainability is at the core of how we operate. We actively work routes to reduce waste and minimize waste.
                </p>

                <div className="space-y-4">
                     <div className="flex items-start gap-4 p-4 border border-gray-100 rounded-lg shadow-sm">
                         <div className="text-[#14b8a6] text-2xl mt-1">
                             <EnvironmentOutlined />
                         </div>
                         <div>
                             <h4 className="font-bold text-gray-800">Reusable materials</h4>
                             <p className="text-xs text-gray-500">Sustainability is at the core of how we operate we actively work</p>
                         </div>
                     </div>
                      <div className="flex items-start gap-4 p-4 border border-gray-100 rounded-lg shadow-sm">
                         <div className="text-[#14b8a6] text-2xl mt-1">
                             <EnvironmentOutlined />
                         </div>
                         <div>
                             <h4 className="font-bold text-gray-800">Reusable materials</h4>
                             <p className="text-xs text-gray-500">Sustainability is at the core of how we operate we actively work</p>
                         </div>
                     </div>
                </div>
            </div>

        </div>
    </section>
  );
};

export default Sustainability;
