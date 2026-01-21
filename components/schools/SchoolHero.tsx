import Image from "next/image";

const SchoolHero = () => {
  return (
    <section className="relative h-100 flex items-center justify-center text-center text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/school-banner.png"
          alt="University Campus"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 max-w-200 px-6">
        <h2 className="font-medium mb-4 text-white text-5xl text-center leading-tight">
          A Custom-Tailored Moving Experience
        </h2>
      </div>
    </section>
  );
};

export default SchoolHero;
