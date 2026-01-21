"use client";

import { useState } from "react";
import { Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const onClose = () => setOpen(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Schools", href: "/schools" },
    // { name: "Pricing", href: "/pricing" },
    { name: "How It work", href: "/how-it-works" },
    { name: "About", href: "/about" },
    { name: "Support", href: "/support" },
  ];

  return (
    <nav className="bg-black text-white px-6 py-6 z-50 sticky top-0 w-full border-b border-gray-900">
      <div className="max-w-360 mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold font-sans hover:opacity-80 transition-opacity z-10"
        >
          {/* Logo Icon Placeholder - keeping it simple as per image "Shield" look */}
          <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center transform rotate-45">
            <div className="w-4 h-4 bg-black transform -rotate-45"></div>
          </div>
          <span className="font-extrabold text-2xl tracking-tight">
            Logoipsum
          </span>
        </Link>

        {/* Desktop Menu - Centered Links */}
        <div className="hidden xl:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-medium hover:text-[#14b8a6] transition-colors ${pathname === link.href ? "text-[#14b8a6] font-bold" : "text-gray-300"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Button - Right */}
        <div className="hidden xl:flex items-center z-10">
          <Link href="/sign-up">
            <Button
              type="primary"
              size="large"
              className="bg-[#23ACA5] hover:bg-[#0d9488]! border-none font-semibold rounded-md px-8! text-base!"
            >
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="xl:hidden">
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
        className={`xl:hidden absolute top-full left-0 w-full bg-black border-t border-gray-900 overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-125 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-base font-medium hover:text-[#14b8a6] transition-colors ${pathname === link.href ? "text-[#14b8a6]" : "text-gray-300"}`}
              onClick={onClose}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-800">
            <Link href="/sign-up" onClick={onClose} className="block w-full">
              <Button
                type="primary"
                block
                size="large"
                className="bg-[#23ACA5] hover:bg-[#0d9488] h-12 font-bold w-full"
              >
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
