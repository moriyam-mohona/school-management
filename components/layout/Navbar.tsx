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
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'About', href: '/about' },
    { name: 'Support', href: '/support' },
  ];

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between z-50 sticky top-0 w-full border-b border-gray-900">
      {/* Logo */}
      <div className="flex items-center gap-2 text-xl font-bold font-sans">
        <div className="w-8 h-8 bg-gradient-to-tr from-[#4096ff] to-[#36cfc9] rounded-full flex items-center justify-center">
            <span className="text-white text-xs">L</span>
        </div>
        <span>Logoipsum</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className={`hover:text-[#14b8a6] transition-colors ${pathname === link.href ? 'text-[#14b8a6] font-bold' : 'text-gray-300'}`}
          >
            {link.name}
          </Link>
        ))}
        <Button type="primary" size="large" className="bg-[#14b8a6] hover:!bg-[#0d9488] border-none font-semibold rounded-md">
          Get Started
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <Button 
            ghost 
            icon={<MenuOutlined className="text-white text-xl" />} 
            onClick={showDrawer} 
            className="border-none hover:bg-white/10"
        />
      </div>

      {/* Mobile Drawer */}
      <Drawer 
        title="Menu" 
        placement="right" 
        onClose={onClose} 
        open={open}
        styles={{ header: { borderBottom: '1px solid #f0f0f0' }, body: { padding: 0 } }}
      >
        <div className="flex flex-col">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="px-6 py-4 text-gray-800 hover:text-[#14b8a6] hover:bg-gray-50 text-lg font-medium border-b border-gray-100 transition-colors"
              onClick={onClose}
            >
              {link.name}
            </Link>
          ))}
          <div className="p-6">
            <Link href="/sign-up" className="block" onClick={onClose}>
              <Button type="primary" block size="large" className="bg-[#14b8a6] hover:!bg-[#0d9488] h-12 font-bold">
                  Get Started
              </Button>
            </Link>
          </div>
        </div>
      </Drawer>
    </nav>
  );
};

export default Navbar;
