import React from "react";
import Image from "next/image";
import { CheckSquareOutlined } from "@ant-design/icons";

interface StepDetailedProps {
  step: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  isReversed?: boolean;
}

const StepDetailed = ({
  step,
  title,
  description,
  items,
  image,
  isReversed,
}: StepDetailedProps) => {
  return (
    <section
      className={`py-16 md:py-24 ${isReversed ? "bg-white" : "bg-[#f0f9fa]"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`flex flex-col gap-12 items-center ${isReversed ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <div className="inline-block bg-[#23ACA5] text-white px-4 py-1 rounded text-sm font-bold uppercase tracking-wide">
              {step}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {title}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {description}
            </p>

            <ul className="space-y-3">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckSquareOutlined className="text-[#23ACA5] text-xl mt-1" />
                  <span className="text-gray-500 text-sm md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image Content */}
          <div className="flex-1 w-full">
            <div
              className={`relative overflow-hidden rounded-2xl shadow-xl h-[300px] md:h-[400px] w-full`}
            >
              <Image src={image} alt={title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepDetailed;
