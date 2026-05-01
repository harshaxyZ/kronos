"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, openCart } = useCartStore();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "SHOP", href: "/#collection" },
    { label: "CUSTOMISE", href: "/customise" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-[56px] bg-white border-b border-border z-50 flex items-center px-4 lg:px-8">
        {/* Left: Logo */}
        <div className="flex-1 flex items-center lg:flex-none">
          <button className="lg:hidden mr-4" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={20} strokeWidth={1.5} />
          </button>
          <Link href="/" className="flex items-center gap-3">
            <Image 
              src="/images/logo.png" 
              alt="KRONOS" 
              width={120} 
              height={32} 
              className="h-6 w-auto object-contain" 
            />
            <span className="font-display text-[14px] lg:text-[18px] font-black uppercase tracking-[3px] text-black">
              KRONOS
            </span>
          </Link>
        </div>

        {/* Right: Links and Icons */}
        <div className="flex-1 flex justify-end items-center gap-8 lg:gap-10">
          <div className="hidden lg:flex gap-10">
            {navLinks.filter(l => l.label !== "HOME").map((link) => (
              <Link key={link.label} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </div>
          
          <button className="hidden lg:block text-black hover:opacity-70 transition-opacity">
            <Search size={18} strokeWidth={1.5} />
          </button>
          
          <button onClick={openCart} className="relative flex items-center gap-2 text-black hover:opacity-70 transition-opacity">
            <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[1.5px]">BAG</span>
            <div className="relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] font-body flex items-center justify-center rounded-full font-bold">
                  {itemCount}
                </span>
              )}
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-[36px] tracking-tight uppercase"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
