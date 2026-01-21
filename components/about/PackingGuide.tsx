import React from "react";
import { CodepenOutlined } from "@ant-design/icons"; // Using a placeholder box-like icon
import Heading from "@/components/typography/Heading";

const PackingGuide = () => {
  const guides = [
    {
      title: "Use Study Boxes",
      desc: "Choose quality boxes and avoid overpacking to prevent damage.",
    },
    {
      title: "Use Study Boxes",
      desc: "Choose quality boxes and avoid overpacking to prevent damage.",
    },
    {
      title: "Use Study Boxes",
      desc: "Choose quality boxes and avoid overpacking to prevent damage.",
    },
    {
      title: "Use Study Boxes",
      desc: "Choose quality boxes and avoid overpacking to prevent damage.",
    },
  ];

  return (
    <section className="py-20 bg-[#f0f0f0]">
      <div className="max-w-[1440px] mx-auto px-6 text-center">
        <Heading level={2} className="text-3xl font-bold mb-4">
          Packing Guide
        </Heading>
        <p className="text-gray-500 mb-12">
          Packing doesn't have to be overwhelming. We guide you every step of
          the way to ensure your items stay safe and organized.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((guide, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-sm flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#e6f7f5] flex items-center justify-center text-[#23ACA5]">
                <CodepenOutlined className="text-2xl" />
              </div>
              <h3 className="font-bold text-lg">{guide.title}</h3>
              <p className="text-xs text-center text-gray-500 leading-relaxed max-w-[200px]">
                {guide.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackingGuide;
