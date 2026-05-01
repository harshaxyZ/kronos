import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-surface py-16 lg:py-24 px-8 border-t border-border">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-0">
          {/* Left */}
          <div>
            <Image 
              src="/images/logo.png" 
              alt="KRONOS" 
              width={160} 
              height={40} 
              className="h-8 w-auto object-contain mb-4" 
            />
            <p className="text-text-muted text-[12px] font-body uppercase tracking-widest font-semibold">
              Premium Indian Streetwear
            </p>
          </div>

          {/* Center */}
          <div className="flex flex-col gap-3">
            {[
              { label: "Shop", href: "/#collection" },
              { label: "Customise", href: "/customise" },
              { label: "Size Guide", href: "/" },
              { label: "Contact", href: "/" },
              { label: "Returns", href: "/" },
            ].map((link) => (
              <Link 
                key={link.label} 
                href={link.href}
                className="text-black text-[11px] uppercase tracking-[1px] hover:opacity-70 transition-opacity"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex lg:justify-end gap-12">
            {["Instagram"].map((social) => (
              <span 
                key={social}
                className="text-black text-[11px] uppercase tracking-[1px] cursor-pointer hover:opacity-70 transition-opacity"
              >
                {social}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-24 pt-8 border-t border-border text-center">
          <p className="text-text-muted text-[10px] font-body uppercase tracking-[2.5px] font-semibold">
            © 2025 KRONOS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
