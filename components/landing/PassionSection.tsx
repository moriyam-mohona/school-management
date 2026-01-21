import Image from "next/image";

const PassionSection = () => {
  return (
    <section className="relative h-180 flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image - Placeholder used, replace with actual image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/passion.jpg"
          alt="Students Studying"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div> {/* Overlay */}
      </div>

      <div className="relative z-10 max-w-360 px-6 mx-auto">
        <h2 className="text-[#23ACA5]! mb-6 font-semibold text-6xl">
          Our Passion
        </h2>
        <h2 className="text-xl font-semibold mb-8 uppercase tracking-wider text-white">
          Do Common Things Uncommonly Well
        </h2>
        <p className="text-gray-400 leading-relaxed max-w-4xl mx-auto">
          Imagine a chaos free move-out week with less traffic and happier
          students. Traditional moving and storage vendors struggle with damage
          accountability, inventory management, and communication. What if the
          student moving experience could be done so well, that it becomes
          something families rave about. Meet Storage Scholars. Since 2017,
          we&apos;ve moved thousands of happy students and hold a 4.8 star
          satisfaction rating. Students everywhere are telling us that
          we&apos;ve solved this common storage problem, uncommonly well.
        </p>
      </div>
    </section>
  );
};

export default PassionSection;
