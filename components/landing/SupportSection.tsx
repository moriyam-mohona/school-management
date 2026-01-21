import Image from "next/image";
import Heading from "@/components/typography/Heading";

const SupportSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        {/* Image Side */}
        <div className="flex-1 w-full max-w-sm">
          <div className="aspect-square relative overflow-hidden rounded-full md:rounded-none">
            <Image
              src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=1974&auto=format&fit=crop"
              alt="Support Team Member"
              fill
              className="object-cover object-top mask-image-gradient"
            />
          </div>
        </div>

        {/* Text Side */}
        <div className="flex-1 text-center md:text-left">
          <Heading level={1} className="text-4xl font-bold mb-4">
            Questions?
          </Heading>
          <p className="text-gray-500 mb-8">
            Our client Service Team is here to help
          </p>

          <hr className="my-6" />

          <div className="space-y-2">
            <a
              href="tel:1-778-820-0377"
              className="text-[#23ACA5] hover:underline mr-4"
            >
              1-778-820-0377
            </a>
            <a
              href="mailto:info@stragehotel.ca"
              className="text-[#23ACA5] hover:underline"
            >
              info@stragehotel.ca
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
