import React from 'react';
import { Button } from 'antd';
import Image from 'next/image';
import Heading from '@/components/typography/Heading';

const Hero = () => {
  return (
    <section className="relative bg-black text-white flex flex-col md:flex-row items-center border-b border-gray-800 overflow-hidden">
      {/* Container for content */}
      <div className="md:w-1/2 w-full flex justify-center md:justify-end bg-black z-10">
          <div className="px-6 md:px-20 py-24 md:py-32 max-w-2xl w-full text-center md:text-left">
            <Heading level={1} className="text-white mb-6">
            Storage, with <br className="hidden md:block" />
            home collection <br className="hidden md:block" />
            and delivery
            </Heading>
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0">
            We collect your stuff right from your home, store it in one of our secure storage facilities, then deliver it
            </p>
            <div>
            <Button type="primary" size="large" className="h-12 px-8 text-lg bg-[#14b8a6] hover:!bg-[#0d9488] border-none font-semibold rounded-md">
                Get Started
            </Button>
            </div>
        </div>
      </div>

      {/* Right Image */}
       <div className="flex-1 w-full h-[400px] md:h-screen md:min-h-[600px] relative">
          {/* Placeholder for the storage boxes image from the screenshot */}
          <div className="absolute inset-0 bg-gray-800">
              {/* Use a real image here if available, for now using a placeholder color/gradient or a generated image if I had one */}
             <Image 
                 src="https://images.unsplash.com/photo-1596236561196-6e54228964f4?q=80&w=2070&auto=format&fit=crop" 
                 alt="Storage Boxes" 
                 fill
                 className="object-cover opacity-80"
                 priority
             />
          </div>
         {/* Overlay gradient for text readability if needed */}
         <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-transparent to-transparent h-1/2 md:h-full md:w-1/2 bottom-0 md:bottom-auto"></div>
      </div>
    </section>
  );
};

export default Hero;
