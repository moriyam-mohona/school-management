import React from 'react';
import Image from 'next/image';
import Heading from '@/components/typography/Heading';

const schools = [
  { name: 'Heritage Academy', logo: 'https://placehold.co/200x100?text=Heritage+Academy' },
  { name: 'University', logo: 'https://placehold.co/200x100?text=University' },
  { name: 'State University', logo: 'https://placehold.co/200x100?text=State+University' },
  { name: 'UC Santa Barbara', logo: 'https://placehold.co/200x100?text=UC+Santa+Barbara' },
  { name: 'Goucher College', logo: 'https://placehold.co/200x100?text=Goucher' },
];

const SchoolsGrid = () => {
  return (
    <section className="py-16 bg-[#fafafa]">
      <div className="max-w-[1440px] mx-auto px-6 text-center">
        <Heading level={2} className="text-3xl font-bold mb-12">Schools We Are Connected With</Heading>
        <div className="flex flex-wrap justify-center gap-8 items-center">
          {schools.map((school, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm w-48 h-32 flex items-center justify-center hover:shadow-md transition-shadow relative">
               {/* Replace with actual Image component when assets are available */}
               <Image 
                 src={school.logo} 
                 alt={school.name} 
                 fill
                 className="object-contain p-4 opacity-80 hover:opacity-100 transition-opacity" 
                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
               />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolsGrid;
