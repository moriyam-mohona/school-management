import React from "react";
import { Button } from "antd";
import Heading from "@/components/typography/Heading";

const CareersCTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="relative bg-[#23ACA5] rounded-3xl overflow-hidden p-12 md:p-24 text-center">
          {/* Background Pattern Overlay (Optional CSS or Image) - keeping simple color for now */}
          <div className="relative z-10 text-white">
            <Heading
              level={2}
              className="text-3xl md:text-4xl font-bold mb-4 text-white"
            >
              Interested in Joining a Dynamic Team?
            </Heading>
            <p className="text-white/90 mb-8">
              Start a career with storage scholars
            </p>
            <Button
              size="large"
              className="bg-white text-[#23ACA5] font-bold border-none hover:!bg-gray-100 px-8 h-12"
            >
              View Careers
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersCTA;
