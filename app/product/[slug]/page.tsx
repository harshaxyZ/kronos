"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { products, formatPrice, ProductSize } from "@/lib/products";
import { useCartStore } from "@/store/cart";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductPage() {
  const router = useRouter();
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { addItem, openCart } = useCartStore();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  // Swipe gesture for trackpad
  const lastTouch = useRef<number | null>(null);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Detect horizontal swipe on trackpad
      if (Math.abs(e.deltaX) > 20 && Math.abs(e.deltaY) < 10) {
        if (e.deltaX < -20) handleBack();
      }
    };
    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  const handleBack = () => {
    router.back();
    // Scroll restoration logic
    setTimeout(() => {
      const scrollPos = sessionStorage.getItem("kronos-scroll");
      if (scrollPos) {
        window.scrollTo({ top: parseInt(scrollPos), behavior: "instant" });
        sessionStorage.removeItem("kronos-scroll");
      }
    }, 100);
  };

  if (!product) return null;

  const next = () => setCurrentIdx((prev) => (prev + 1) % product.images.length);
  const prev = () => setCurrentIdx((prev) => (prev - 1 + product.images.length) % product.images.length);

  const handleAdd = () => {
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

  return (
    <div className="min-h-screen pt-24 pb-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Back Button */}
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 text-text-muted hover:text-black transition-colors mb-12"
        >
          <ArrowLeft size={20} strokeWidth={1.5} />
          <span className="text-[11px] uppercase tracking-widest font-semibold">Back to Collection</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Images */}
          <div className="flex-1">
            <div className="relative aspect-[3/4] bg-transparent overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[currentIdx]}
                    alt={product.name}
                    fill
                    className="object-cover mix-blend-darken"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between z-10">
                <button onClick={prev} className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black shadow-sm">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={next} className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black shadow-sm">
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {product.images.map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentIdx ? "bg-black" : "bg-text-muted/30"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-[480px] space-y-10">
            <div>
              <h1 className="font-display text-[28px] uppercase tracking-tight mb-2">
                {product.name}
              </h1>
              <p className="text-[16px] font-medium">
                {formatPrice(product.price)}
              </p>
            </div>

            <p className="text-text-secondary font-body text-[14px] font-light leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[3px] text-text-muted font-bold">SELECT SIZE</span>
              <div className="grid grid-cols-5 gap-px bg-border p-px">
                {["XS", "S", "M", "L", "XL"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s as ProductSize)}
                    className={`py-5 text-[10px] font-semibold tracking-[2px] transition-colors ${selectedSize === s ? "bg-black text-white" : "bg-white text-black hover:bg-surface"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAdd}
              disabled={!selectedSize}
              className={`w-full py-6 text-[10px] font-semibold uppercase tracking-[3px] transition-all ${
                selectedSize 
                ? "bg-black text-white hover:bg-opacity-90" 
                : "bg-text-muted/10 text-text-muted cursor-not-allowed"
              }`}
            >
              {isAdded ? "✓ ADDED TO BAG" : "ADD TO BAG"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
