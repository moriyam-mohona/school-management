import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#0f1016] text-white py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand / Links */}
                <div className="flex flex-col gap-4">
                    {['Home', 'Schools', 'Pricing', 'How it work', 'About', 'Support'].map(item => (
                        <a key={item} href="#" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">{item}</a>
                    ))}
                </div>

                {/* FAQs */}
                <div className="flex flex-col gap-4">
                    <h3 className="font-bold text-lg mb-2">FAQS</h3>
                    <a href="#" className="text-gray-400 hover:text-white">Ship to school</a>
                    <a href="#" className="text-gray-400 hover:text-white">View Career</a>
                    <a href="#" className="text-gray-400 hover:text-white">Get A quote</a>
                </div>

                {/* Address */}
                <div>
                     <h3 className="font-bold text-lg mb-4">Address:</h3>
                     <p className="text-gray-400 text-sm max-w-[200px]">500 w 5th st, suite 400, Winston Salem, nc 27101</p>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Contact:</h3>
                    <p className="text-gray-400 text-sm mb-4">(336) 815-0100</p>
                    <a href="mailto:info@storagescholars.com" className="text-gray-400 text-sm hover:text-white">info@storagescholars.com</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
