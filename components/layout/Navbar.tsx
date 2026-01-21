'use client';

import React, { useState } from 'react';
import { Button, Drawer } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Schools', href: '/schools' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'How It work', href: '/how-it-works' },
    { name: 'About', href: '/about' },
    { name: 'Support', href: '/support' },
  ];

  return (
    <nav className="bg-black text-white px-6 py-4 z-50 sticky top-0 w-full border-b border-gray-900 relative">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold font-sans hover:opacity-80 transition-opacity z-10">
            {/* Logo Icon Placeholder - keeping it simple as per image "Shield" look */}
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center transform rotate-45">
                <div className="w-4 h-4 bg-black transform -rotate-45"></div>
            </div>
            <span className="font-extrabold text-2xl tracking-tight">Logoipsum</span>
        </Link>

        {/* Desktop Menu - Centered Links */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
            <Link 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium hover:text-[#14b8a6] transition-colors ${pathname === link.href ? 'text-[#14b8a6] font-bold' : 'text-gray-300'}`}
            >
                {link.name}
            </Link>
            ))}
        </div>

        {/* Desktop Button - Right */}
        <div className="hidden md:flex items-center z-10">
            <Link href="/sign-up">
                <Button type="primary" size="large" className="bg-[#14b8a6] hover:!bg-[#0d9488] border-none font-semibold rounded-md px-8">
                Get Started
                </Button>
            </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
            <Button 
                ghost 
                icon={<MenuOutlined className="text-white text-xl" />} 
                onClick={() => setOpen(!open)} 
                className="border-none hover:bg-white/10"
            />
        </div>
      </div>

      {/* Mobile Dropdown Menu (Top-Down) */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-black border-t border-gray-900 overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`text-lg font-medium hover:text-[#14b8a6] transition-colors ${pathname === link.href ? 'text-[#14b8a6]' : 'text-gray-300'}`}
              onClick={onClose}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-800">
             <Link href="/sign-up" onClick={onClose} className="block w-full">
                <Button type="primary" block size="large" className="bg-[#14b8a6] hover:!bg-[#0d9488] h-12 font-bold w-full">
                    Get Started
                </Button>
             </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
