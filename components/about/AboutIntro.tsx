import Image from "next/image";
import Heading from "@/components/typography/Heading";

const AboutIntro = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-6 flex flex-col lg:flex-row gap-16">
        {/* Text Content */}
        <div className="flex-2">
          <Heading level={2} className="text-4xl font-bold mb-6">
            About Us
          </Heading>
          <p className="text-gray-600 mb-12 leading-relaxed">
            Earlier to my arrival at college in 2016, I struck a deal with my
            parents. Although they would not pay the full price of private
            school tuition, they agreed to pay the equivalent cost of a state
            school education if I covered the remaining fee.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#e6f7f5] p-6 rounded-lg border border-[#b2e3de] md:col-span-2">
              <h3 className="font-bold text-2xl mb-4 text-black">Who We Are</h3>
              <p className=" text-gray-500">
                We are a customer-focused storage and logistics service designed
                to simplify life during transitions. Whether you&apos;re moving
                out for a break, relocating are a customer-focused storage and
                logistics service designed to simplify life during transitions.
                Whether you&apos;re moving out for a break, relocating
              </p>
            </div>
            <div className="bg-[#e6f7f5] p-6 rounded-lg border border-[#b2e3de]">
              <h3 className="font-bold text-2xl mb-4 text-black">Who We Are</h3>
              <p className="text-gray-500">
                We are a customer-focused storage and logistics service designed
                to simplify life during transitions. Whether you&apos;re moving
                out for a break, relocating are a customer-focused storage and
                logistics service designed to simplify life during transitions.
                Whether you&apos;re moving out for a break, relocating
              </p>
            </div>
            <div className="bg-[#e6f7f5] p-6 rounded-lg border border-[#b2e3de]">
              <h3 className="font-bold text-2xl mb-4 text-black">Who We Are</h3>
              <p className="text-gray-500">
                We are a customer-focused storage and logistics service designed
                to simplify life during transitions. Whether you&apos;re moving
                out for a break, relocating are a customer-focused storage and
                logistics service designed to simplify life during transitions.
                Whether you&apos;re moving out for a break, relocating
              </p>
            </div>
          </div>
        </div>

        {/* Image Content */}
        <div className="flex-1">
          <div className="rounded-2xl overflow-hidden shadow-lg h-full max-h-150 relative min-h-100">
            <Image
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1949&auto=format&fit=crop"
              alt="Team Working"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
