import Image from "next/image";
import { CodepenOutlined, EnvironmentOutlined } from "@ant-design/icons";

const Sustainability = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-6 flex flex-col md:flex-row gap-12 items-center">
        {/* Image */}
        <div className="flex-1 w-full">
          <div className="rounded-2xl overflow-hidden shadow-lg h-100 relative">
            <Image
              src="/images/sustainability.png"
              alt="Sustainability"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-2 text-black">Sustainability</h2>
          <h3 className="text-lg font-bold text-gray-600 mb-6 tracking-wider">
            Commitment to a Greener Future
          </h3>
          <p className="text-gray-600 mb-8">
            Sustainability is at the core of how we operate. We actively work
            routes to reduce waste and minimize waste.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 border border-gray-100 rounded-2xl shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#e6f7f5] flex items-center justify-center text-[#23ACA5]">
                <CodepenOutlined className="text-3xl" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-gray-800">
                  Reusable materials
                </h4>
                <p className="text-gray-500">
                  Sustainability is at the core of how we operate we actively
                  work
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 border border-gray-100 rounded-2xl shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#e6f7f5] flex items-center justify-center text-[#23ACA5]">
                <EnvironmentOutlined className="text-3xl" />
              </div>
              <div>
                <h4 className="font-bold text-xl text-gray-800">
                  Reusable materials
                </h4>
                <p className="text-gray-500">
                  Sustainability is at the core of how we operate we actively
                  work
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
