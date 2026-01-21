import React from 'react';
import { GlobalOutlined, PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';

const PricingSection = () => {
    const tiers = [
        {
            name: 'Small',
            price: 15,
            desc: 'Per item monthly',
            items: ['Anything smaller than a box', '(Small) Out-of-Box item', 'Art Portfolio', 'Shoe Rack', 'Folding Chair', 'Swiffer/Broom']
        },
        {
            name: 'Medium',
            price: 25,
            desc: 'Per item monthly',
            items: ['Anything about the size of a box', '(Medium) Out-of-Box item', 'Ottoman', 'Night Stand', 'Night Stand']
        },
        {
            name: 'Large',
            price: 30,
            desc: 'Per item monthly',
            items: ['Anything Larger than a box', '(Large) Out-of-Box item', 'Mini Fridge', 'Mattress Pad', 'Desk Chair', 'Trunk']
        },
        {
            name: 'x-large',
            price: 40,
            desc: 'Per item monthly',
            items: ['Furniture, large appliances, etc', 'Trash Bag', 'Bicycle', 'Sookcase', 'Box 6 Cubic Feet', 'Cabinet']

        },
        {
            name: 'Shipping',
            price: 50,
            desc: 'Per item monthly',
            items: ['You pay a per-item fee plus FedEx shipping costs', '0-500 Miles: Est. ~$40', '500-1000 Miles: Est. ~$65', '1000-1500 Miles Est~$85']
        }
    ];

    return (
        <section className="py-20 bg-white" id="pricing">
            <div className="max-w-[1440px] mx-auto px-6">
                 {/* Scrollable container for mobile responsiveness if needed, though grid is preferred */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {tiers.map((tier) => (
                        <div key={tier.name} className="flex flex-col bg-[#f5f5f5] rounded-lg overflow-hidden pb-4">
                            <div className="p-6 text-center border-b border-gray-200">
                                <h3 className="font-bold text-lg mb-4">{tier.name}</h3>
                                <div className="text-[#14b8a6] text-3xl font-bold mb-1">${tier.price}</div>
                                <div className="text-xs text-gray-500">{tier.desc}</div>
                                <div className="mt-4 text-[#14b8a6]">
                                    <GlobalOutlined style={{ fontSize: '24px' }} />
                                </div>
                            </div>
                            
                            <div className="p-4 flex-1">
                                <h4 className="text-[#14b8a6] text-sm font-semibold text-center mb-4">Common {tier.name} Items</h4>
                                <ul className="text-xs text-center space-y-2 text-gray-700 font-medium">
                                    {tier.items.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                           
                           <div className="px-4 mt-2">
                               <Button block className="bg-gray-200 border-none shadow-none text-xs flex items-center justify-between px-4 h-8">
                                   <span>Show More Item</span>
                                   <PlusOutlined style={{ fontSize: '10px' }} />
                               </Button>
                           </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
