import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-[#0f1016] text-white py-16 px-6 md:px-20 border-t border-gray-900">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand / Links */}
                <div className="flex flex-col gap-4">
                    <Link href="/" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">Home</Link>
                    <Link href="/schools" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">Schools</Link>
                    <Link href="/pricing" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">Pricing</Link>
                    <Link href="/how-it-works" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">How it works</Link>
                    <Link href="/about" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">About</Link>
                    <Link href="/support" className="font-semibold text-lg hover:text-[#14b8a6] transition-colors">Support</Link>
                </div>

                {/* FAQs */}
                <div className="flex flex-col gap-4">
                    <h3 className="font-bold text-lg mb-2 text-[#14b8a6]">FAQS</h3>
                    <Link href="/support" className="text-gray-400 hover:text-white transition-colors">Ship to school</Link>
                    <Link href="/about" className="text-gray-400 hover:text-white transition-colors">View Career</Link>
                    <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">Get A quote</Link>
                </div>

                {/* Address */}
                <div>
                     <h3 className="font-bold text-lg mb-4 text-[#14b8a6]">Address:</h3>
                     <p className="text-gray-400 text-base max-w-[200px] leading-relaxed">500 w 5th st, suite 400, Winston Salem, nc 27101</p>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-bold text-lg mb-4 text-[#14b8a6]">Contact:</h3>
                    <p className="text-gray-400 text-base mb-4">(336) 815-0100</p>
                    <a href="mailto:info@storagescholars.com" className="text-gray-400 text-base hover:text-white transition-colors">info@storagescholars.com</a>
                </div>
            </div>
            
            <div className="max-w-[1440px] mx-auto mt-12 pt-8 border-t border-gray-900 text-center text-gray-600 text-sm">
                © {new Date().getFullYear()} Storage Scholars. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
