"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, LayoutGrid, Sparkles } from "lucide-react";
import { useCartStore } from "@/store/cart";

export function MobileNav() {
  const pathname = usePathname();
  const { openCart, items } = useCartStore();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const links = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/#collection", icon: LayoutGrid },
    { label: "Customise", href: "/customise", icon: Sparkles },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 h-[56px] bg-white border-t border-border z-[45] flex items-center justify-around px-2">
      {links.map((link) => (
        <Link 
          key={link.label}
          href={link.href} 
          className={`flex flex-col items-center gap-1 flex-1 transition-colors ${pathname === link.href ? "text-black" : "text-text-muted"}`}
        >
          <link.icon size={18} strokeWidth={1.5} />
          <span className="text-[9px] font-body uppercase tracking-widest font-semibold">{link.label}</span>
        </Link>
      ))}
      <button 
        onClick={openCart} 
        className="flex flex-col items-center gap-1 flex-1 relative text-text-muted hover:text-black transition-colors"
      >
        <ShoppingBag size={18} strokeWidth={1.5} />
        <span className="text-[9px] font-body uppercase tracking-widest font-semibold">Cart</span>
        {itemCount > 0 && (
          <span className="absolute top-0 right-1/2 translate-x-4 w-3.5 h-3.5 bg-black text-white text-[7px] flex items-center justify-center rounded-full font-bold">
            {itemCount}
          </span>
        )}
      </button>
    </div>
  );
}
