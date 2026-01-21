import Image from "next/image";

const AboutHero = () => {
  return (
    <section className="relative h-100 flex items-center justify-center">
      {/* Background - Replace with team/group photo from design */}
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
          About Us
        </h2>
      </div>
    </section>
  );
};

export default AboutHero;
