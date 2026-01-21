import React from 'react';
import { CheckCircleFilled } from '@ant-design/icons';
import { Button } from 'antd';

const PricingComparison = () => {
  const rows = [
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' },
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' }, // Repeating labels as per screenshot pattern visualization, typically these would be unique features
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' },
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' },
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' },
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' },
    { label: 'Packing Supplies', scholars: true, diy: '$68\nPacking Supplies' },
  ];

  // Using a more realistic set of features for comparison based on context
  const features = [
      { name: 'Door-to-Door Pickup', diyCost: 'You Haul' },
      { name: 'Free Boxes & Tape', diyCost: '$50+' },
      { name: 'Insurance Coverage', diyCost: 'Extra Cost' },
      { name: 'Climate Controlled', diyCost: 'Varies' },
      { name: 'Online Inventory', diyCost: 'None' },
      { name: 'In-Room Delivery', diyCost: 'Self Move' },
  ];

  return (
    <section className="bg-[#effcfb] py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-2">Storage Scholars vs DIY</h2>
        <p className="text-gray-500 mb-12">Save time & Save Money</p>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
           {/* Header */}
           <div className="grid grid-cols-3 text-center">
               <div className="p-4"></div> {/* Empty corner */}
               <div className="bg-[#0f1016] text-white py-6 px-4 rounded-t-xl mx-2 -mt-2 relative z-10">
                   <h3 className="font-bold text-xl">Storage Scholars</h3>
               </div>
               <div className="py-6 px-4">
                   <h3 className="font-bold text-xl text-gray-800">DIY</h3>
               </div>
           </div>

           {/* Rows */}
           <div className="relative">
                {/* Black Overlay Background for Middle Column */}
               <div className="absolute top-0 bottom-0 left-1/3 right-1/3 bg-[#0f1016] mx-2 z-0"></div>

               {features.map((feature, index) => (
                   <div key={index} className="grid grid-cols-3 items-center relative z-10 border-b border-gray-800/10 last:border-0">
                       <div className="p-4 text-left md:text-right font-medium text-gray-600 bg-white">
                           {feature.name}
                       </div>
                       <div className="p-4 text-center">
                           <CheckCircleFilled className="text-[#52c41a] text-xl bg-white rounded-full" />
                       </div>
                       <div className="p-4 text-center text-gray-500 font-medium bg-white">
                           {feature.diyCost}
                       </div>
                   </div>
               ))}
               
               {/* Footer Row within the dark column */}
               <div className="grid grid-cols-3 items-center relative z-10 pb-6 pt-4">
                    <div className="bg-white h-full"></div>
                    <div className="text-center text-white">
                        <div className="text-xl font-bold">$145/MO</div>
                        <div className="text-xs text-gray-400">2021 Avg</div>
                    </div>
                    <div className="bg-white h-full"></div>
               </div>
           </div>
        </div>
        
        <div className="mt-12">
            <Button type="primary" size="large" className="bg-[#14b8a6] hover:!bg-[#0d9488] px-8 h-12 font-bold rounded-md">
                Ready to get moving
            </Button>
        </div>

      </div>
    </section>
  );
};

export default PricingComparison;
