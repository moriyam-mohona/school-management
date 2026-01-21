import SupportHero from "@/components/support/SupportHero";
import FAQSection from "@/components/landing/FAQSection";
import ContactForm from "@/components/support/ContactForm";
import SchoolAdmins from "@/components/support/SchoolAdmins";
import { Button } from "antd";

export const metadata = {
  title: "Support - Storage Scholars",
  description: "Get help and contact our support team.",
};

export default function SupportPage() {
  return (
    <main className="min-h-screen">
      <SupportHero />
      <FAQSection /> {/* FAQs are reused here per design */}
      <ContactForm />
      <SchoolAdmins />
      {/* Bottom CTA similar to design */}
      <div className="bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto bg-[#23ACA5] rounded-3xl p-8 md:px-12 md:py-18 text-center text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h2 className="text-4xl! font-semibold mb-2">Wanna Move?</h2>
            <p className="text-white/90">
              Our team will measure it upon pick-up and price it by similar
              sized items on the list above.
            </p>
          </div>
          <div>
            <div className="bg-white/10 rounded-lg p-6">
              <h3 className="font-bold mb-2">
                Want to build your own estimate?
              </h3>
              <Button
                size="large"
                className="w-full bg-white text-[#23ACA5]! font-semibold! rounded-lg! border-none hover:bg-gray-100!"
              >
                Get started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
