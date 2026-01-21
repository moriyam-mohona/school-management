/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button, Input, Form } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import Heading from "../typography/Heading";

const { TextArea } = Input;

const ContactForm = () => {
  const onFinish = (values: any) => {
    console.log("Form Values:", values);
  };

  return (
    <section className="py-20 bg-[#d7eef1]">
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <Heading level={2} className="text-center mb-4">
          Contact Us
        </Heading>
        <p className="text-center text-gray-600 mb-12 text-lg max-w-3xl mx-auto">
          Have a question about NFTs, transactions, or your account? Send us a
          message and our support team will respond as soon as possible.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Form Side */}
        <div>
          <h3 className="font-bold text-2xl mb-6 text-black">Write Us</h3>
          <Form layout="vertical" size="large" onFinish={onFinish}>
            <Form.Item name="name" className="mb-4">
              <Input
                placeholder="Name"
                className="bg-[#e6f7f5] border-transparent hover:border-[#23ACA5] focus:border-[#23ACA5] h-12!"
              />
            </Form.Item>
            <Form.Item name="email" className="mb-4">
              <Input
                placeholder="Email"
                className="bg-[#e6f7f5] border-[#23ACA580]! focus:border-[#23ACA5] h-12!"
              />
            </Form.Item>
            <Form.Item name="team" className="mb-4">
              <Input
                placeholder="Team"
                className="bg-[#e6f7f5] border-[#23ACA580]! focus:border-[#23ACA5] h-12!"
              />
            </Form.Item>
            <Form.Item name="comment" className="mb-6">
              <TextArea
                rows={4}
                placeholder="Comment"
                className="bg-[#e6f7f5] border-[#23ACA580]! focus:border-[#23ACA5]"
              />
            </Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="bg-[#23ACA5] hover:bg-[#0d9488]! font-bold px-8! text-base!"
            >
              Send Message
            </Button>
          </Form>
        </div>

        {/* Info Side */}
        <div className="flex flex-col justify-center space-y-2">
          <div>
            <h3 className="font-bold text-2xl mb-6 text-black">
              Contact Information
            </h3>
            <p className="text-gray-500 mb-6">
              From startup to enterprise, browse perfect plan to fit your needs
              and enhance your business.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#23ACA5]/10 flex items-center justify-center text-[#23ACA5]">
                <PhoneOutlined className="text-xl!" />
              </div>
              <span className="text-gray-600">(907) 555-0101</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#23ACA5]/10 flex items-center justify-center text-[#23ACA5]">
                <MailOutlined className="text-xl!" />
              </div>
              <span className="text-gray-600">uiuxdesign@gmail.com</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#23ACA5]/10 flex items-center justify-center text-[#23ACA5]">
                <EnvironmentOutlined className="text-xl!" />
              </div>
              <span className="text-gray-600">
                6391 Elgin Dhaka, Bangladesh 1212
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
