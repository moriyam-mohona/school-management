import Image from "next/image";
import Heading from "@/components/typography/Heading";

const schools = [
  {
    name: "Heritage Academy",
    logo: "/images/dummy-school-one.png",
  },
  { name: "University", logo: "/images/dummy-school-two.png" },
  {
    name: "State University",
    logo: "/images/dummy-school-three.png",
  },
  {
    name: "UC Santa Barbara",
    logo: "/images/dummy-school-four.png",
  },
  {
    name: "Goucher College",
    logo: "/images/dummy-school-one.png",
  },
  { name: "Boston College", logo: "/images/dummy-school-two.png" },
  {
    name: "Wake Forest",
    logo: "/images/dummy-school-three.png",
  },
];

const SchoolsGrid = () => {
  return (
    <section className="py-16 bg-[#fafafa] overflow-hidden">
      <div className="mx-auto px-6 text-center mb-12">
        <Heading level={2} className="text-3xl font-bold">
          Schools We Are Connected With
        </Heading>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Gradient Masks for smooth fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-[#fafafa] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-[#fafafa] to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-scroll w-max gap-12 items-center">
          {/* Doubled list for seamless loop */}
          {[...schools, ...schools, ...schools, ...schools].map(
            (school, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm w-48 h-36 flex items-center justify-center border border-gray-100 shrink-0"
              >
                <Image
                  src={school.logo}
                  alt={school.name}
                  width={150}
                  height={80}
                  className="object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default SchoolsGrid;
