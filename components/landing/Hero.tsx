import { Button } from "antd";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative bg-black text-white flex flex-col lg:flex-row items-center border-b border-gray-800 overflow-hidden">
      {/* Container for content */}
      <div className="lg:w-1/2 w-full flex justify-center items-center bg-black z-10">
        <div className="px-6 md:px-20 py-16 md:py-24 lg:max-w-2xl w-full text-center lg:text-left">
          <h2 className="text-3xl xl:text-5xl font-semibold text-white mb-6 leading-tight tracking-wide">
            Storage, with <br className="hidden lg:block" />
            home collection <br className="hidden lg:block" />
            and delivery
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-8 max-w-lg mx-auto md:mx-0">
            We collect your stuff right from your home, store it in one of our
            secure storage facilities, then deliver it
          </p>
          <div>
            <Button
              type="primary"
              size="large"
              className="bg-[#23ACA5] hover:bg-[#0d9488]! border-none font-semibold rounded-md px-8! text-base!"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 w-full h-160 relative">
        {/* Placeholder for the storage boxes image from the screenshot */}
        <div className="absolute inset-0 bg-gray-800">
          {/* Use a real image here if available, for now using a placeholder color/gradient or a generated image if I had one */}
          <Image
            src="/images/hero.png"
            alt="Storage Boxes"
            fill
            className="object-cover opacity-80"
            priority
          />
        </div>
        {/* Overlay gradient for text readability if needed */}
        <div className="absolute inset-0 bg-linear-to-t md:bg-linear-to-r from-black via-transparent to-transparent h-1/2 md:h-full md:w-1/2 bottom-0 md:bottom-auto"></div>
      </div>
    </section>
  );
};

export default Hero;
