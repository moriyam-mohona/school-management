"use client";

import React from "react";
import { Collapse } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import Heading from "@/components/typography/Heading";

const { Panel } = Collapse;

const items = [
  {
    key: "1",
    label: "How much does it cost?",
    children: (
      <p>
        Please visit your school&apos;s page to see what tiers the most commonly
        stored items fall into and the price of each tier. All items will be
        charged for a minimum of 4 months. If you would like an estimate of your
        total cost, please use our helpful pricing calculator located on our
        pricing page or reach out to our customer service team.
      </p>
    ),
  },
  {
    key: "2",
    label: "What are the complimentary move dates for my university?",
    children: <p>Check your school specific page for details on move dates.</p>,
  },
  {
    key: "3",
    label: "Do I have to store all 4 months? What about abroad storage?",
    children: <p>We offer flexible storage duration options.</p>,
  },
  {
    key: "4",
    label: "Can I use Storage Scholars if I'm transferring schools?",
    children: <p>Yes, we can help with inter-school transfers.</p>,
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <Heading level={2} className="text-center mb-4">
          FAQS
        </Heading>
        <p className="text-center text-gray-600 mb-12">
          Learn more about pick up, delivery, billing, customer support, and
          more
        </p>

        <Collapse
          ghost
          expandIconPosition="end"
          expandIcon={({ isActive }) => (
            <PlusOutlined rotate={isActive ? 45 : 0} />
          )}
          className="site-collapse-custom-collapse"
        >
          {items.map((item) => (
            <Panel
              header={
                <span className="font-bold text-xl py-1 block">
                  {item.label}
                </span>
              }
              key={item.key}
              className="border-b border-gray-200 py-2"
            >
              {item.children}
            </Panel>
          ))}
        </Collapse>
      </div>
    </section>
  );
};

export default FAQSection;
