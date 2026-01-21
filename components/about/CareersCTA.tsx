import { Button } from "antd";

const CareersCTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-6">
        <div className="relative bg-[#23ACA5] rounded-4xl overflow-hidden p-12 md:p-24 text-center">
          {/* Background Pattern Overlay (Optional CSS or Image) - keeping simple color for now */}
          <div className="relative z-10 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Interested in Joining a Dynamic Team?
            </h2>
            <p className="text-white/90 mb-8 text-xl">
              Start a career with storage scholars
            </p>
            <Button
              size="large"
              className="bg-white text-[#23ACA5]! font-bold border-none hover:bg-gray-100! px-8! h-12! rounded-lg!"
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
