'use client';

import React from 'react';
import { Button, Input, Form } from 'antd';
import { PhoneOutlined, MailOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { TextArea } = Input;

const ContactForm = () => {
  const onFinish = (values: any) => {
    console.log('Form Values:', values);
  };

  return (
    <section className="py-20 bg-[#f0f9fa]">
        <div className="max-w-7xl mx-auto px-6 text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
            <p className="text-gray-500">Have a question about NFTS, transactions, or your account? <br/> Send us a message and our support team will respond as soon as possible.</p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Form Side */}
            <div>
                 <h3 className="font-bold text-lg mb-6">Write Us</h3>
                 <Form layout="vertical" size="large" onFinish={onFinish}>
                     <Form.Item name="name" className="mb-4">
                         <Input placeholder="Name" className="bg-[#e6f7f5] border-transparent hover:border-[#14b8a6] focus:border-[#14b8a6]" />
                     </Form.Item>
                     <Form.Item name="email" className="mb-4">
                         <Input placeholder="Email" className="bg-[#e6f7f5] border-transparent hover:border-[#14b8a6] focus:border-[#14b8a6]" />
                     </Form.Item>
                      <Form.Item name="team" className="mb-4">
                         <Input placeholder="Team" className="bg-[#e6f7f5] border-transparent hover:border-[#14b8a6] focus:border-[#14b8a6]" />
                     </Form.Item>
                     <Form.Item name="comment" className="mb-6">
                         <TextArea rows={4} placeholder="Comment" className="bg-[#e6f7f5] border-transparent hover:border-[#14b8a6] focus:border-[#14b8a6]" />
                     </Form.Item>
                     <Button type="primary" htmlType="submit" className="bg-[#14b8a6] hover:!bg-[#0d9488] font-bold px-8">
                         Send Message
                     </Button>
                 </Form>
            </div>

            {/* Info Side */}
            <div className="flex flex-col justify-center space-y-8">
                <div>
                     <h3 className="font-bold text-lg mb-2">Contact Information</h3>
                     <p className="text-xs text-gray-500 mb-6">From startup to enterprise, browse perfect plan to fit your needs and enhance your business.</p>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-[#14b8a6]/10 flex items-center justify-center text-[#14b8a6]">
                             <PhoneOutlined />
                         </div>
                         <span className="text-gray-600">(907) 555-0101</span>
                    </div>
                     <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-[#14b8a6]/10 flex items-center justify-center text-[#14b8a6]">
                             <MailOutlined />
                         </div>
                         <span className="text-gray-600">uiuxdesign@gmail.com</span>
                    </div>
                     <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-[#14b8a6]/10 flex items-center justify-center text-[#14b8a6]">
                             <EnvironmentOutlined />
                         </div>
                         <span className="text-gray-600">6391 Elgin Dhaka, Bangladesh 1212</span>
                    </div>
                </div>
            </div>

        </div>
    </section>
  );
};

export default ContactForm;
