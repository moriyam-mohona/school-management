import {
  TruckOutlined,
  DollarCircleOutlined,
  LaptopOutlined,
  LockOutlined,
} from "@ant-design/icons";
import Heading from "../typography/Heading";

const steps = [
  {
    icon: <TruckOutlined className="text-7xl text-black" />,
    text: "UK-wide solution as soon as the next day",
  },
  {
    icon: <DollarCircleOutlined className="text-7xl text-black" />,
    text: "only pay for what you store",
  },
  {
    icon: <LaptopOutlined className="text-7xl text-black" />,
    text: "Book online in minutes",
  },
  {
    icon: <LockOutlined className="text-7xl text-black" />,
    text: "Storage insured and secured 24/7",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <Heading level={2} className="mb-16 text-3xl font-bold">
          How It Works
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center gap-6">
              <div className="mb-2 text-black/80">{step.icon}</div>
              <p className="text-gray-500 font-medium text-lg max-w-50 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
