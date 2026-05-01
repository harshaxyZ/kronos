"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product, ProductSize, formatPrice } from "@/lib/products";
import { useCartStore } from "@/store/cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem, openCart } = useCartStore();

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % product.images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedSize) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      image: product.images[0],
    });
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      openCart();
    }, 1200);
  };

  const handleNavigate = () => {
    sessionStorage.setItem("kronos-scroll", window.scrollY.toString());
    router.push(`/product/${product.slug}`);
  };

  return (
    <div 
      className="group flex flex-col cursor-pointer bg-surface"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleNavigate}
    >
      {/* Image Area */}
      <div className="relative aspect-[3/4] overflow-hidden w-full h-full bg-transparent">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-20 bg-black text-white text-[8px] font-black uppercase tracking-[3px] px-3 py-1.5 shadow-xl">
            {product.badge}
          </div>
        )}

        {/* Stacked Images */}
        {product.images.map((img, i) => (
          <motion.div
            key={img}
            initial={false}
            animate={{ 
              opacity: i === currentIdx ? 1 : 0,
              scale: isHovered && i === currentIdx ? 1.05 : 1
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
            style={{ zIndex: i === currentIdx ? 2 : 1 }}
          >
            <Image
              src={img}
              alt={product.name}
              fill
              className="object-cover w-full h-full mix-blend-darken"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </motion.div>
        ))}

        {/* Arrows */}
        <div className={`absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between z-[10] transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
          <button 
            onClick={prev} 
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-black shadow-sm hover:bg-white transition-all transform hover:scale-110"
          >
            <ChevronLeft size={18} strokeWidth={1} />
          </button>
          <button 
            onClick={next} 
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-black shadow-sm hover:bg-white transition-all transform hover:scale-110"
          >
            <ChevronRight size={18} strokeWidth={1} />
          </button>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-[10]">
          {product.images.map((_, i) => (
            <div 
              key={i} 
              className={`h-[1.5px] transition-all duration-500 ${i === currentIdx ? "w-6 bg-black" : "w-2 bg-black/10"}`}
            />
          ))}
        </div>

        {/* Controls Overlay (Slide Up) */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden h-[130px] z-[11]">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: (isHovered || (typeof window !== 'undefined' && window.innerWidth < 1024)) ? 0 : "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 bottom-0 bg-white/98 p-5 pointer-events-auto flex flex-col gap-4 border-t border-border/50"
          >
            <div className="flex gap-2 justify-center">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => { e.stopPropagation(); setSelectedSize(size); }}
                  className={`text-[9px] font-bold border px-3 py-1.5 tracking-[2px] transition-all duration-300 ${
                    selectedSize === size ? "bg-black text-white border-black" : "border-border/60 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              onClick={handleAdd}
              disabled={!selectedSize}
              className={`w-full py-4 text-[9px] font-bold uppercase tracking-[4px] transition-all duration-500 overflow-hidden relative ${
                selectedSize 
                ? "bg-black text-white" 
                : "bg-neutral-50 text-neutral-400 cursor-not-allowed"
              }`}
            >
              <span className="relative z-10">{isAdded ? "✓ IN YOUR BAG" : "ADD TO BAG"}</span>
              {selectedSize && !isAdded && (
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  className="absolute inset-0 bg-neutral-800"
                  transition={{ duration: 0.3 }}
                />
              )}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Info Area */}
      <div className="py-6 px-1 flex flex-col items-center text-center gap-1.5 bg-white">
        <h3 className="text-[10px] font-display uppercase tracking-[3px] font-black text-black/80">
          {product.name}
        </h3>
        <span className="text-[12px] font-body font-light tracking-wider text-neutral-500">
          {formatPrice(product.price)}
        </span>
      </div>
    </div>
  );
}
