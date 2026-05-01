"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, ShieldCheck, Truck, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { products, formatPrice, ProductSize } from "@/lib/products";
import { useCartStore } from "@/store/cart";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const product = products.find((p) => p.slug === slug);
  const { addItem, openCart } = useCartStore();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) return <div className="pt-32 text-center">Product not found.</div>;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setIsAdding(true);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      image: product.images[0],
    });
    setTimeout(() => {
      setIsAdding(false);
      openCart();
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[10px] tracking-widest font-bold uppercase text-text-muted hover:text-accent mb-12 transition-colors"
        >
          <ChevronLeft size={14} /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Image Gallery */}
          <div className="lg:col-span-7 flex gap-4">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImageIndex(i)}
                  className={`relative w-20 aspect-[3/4] bg-card overflow-hidden border transition-all ${
                    currentImageIndex === i ? "border-accent" : "border-transparent opacity-60"
                  }`}
                >
                  <Image src={img} alt={`${product.name} ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative aspect-[3/4] bg-card overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              
              {/* Mobile Arrows */}
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between md:hidden">
                <button 
                  onClick={() => setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)}
                  className="w-10 h-10 bg-white/80 flex items-center justify-center"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={() => setCurrentImageIndex((prev) => (prev + 1) % product.images.length)}
                  className="w-10 h-10 bg-white/80 flex items-center justify-center"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-12">
              <span className="text-[10px] tracking-[0.4em] text-gold uppercase font-bold mb-4 block">
                {product.category} — {product.badge || "Signature"}
              </span>
              <h1 className="font-display text-5xl lg:text-7xl tracking-tighter uppercase mb-6 leading-none">
                {product.name.split(" — ").map((part, i) => (
                  <span key={i} className={i === 1 ? "italic block mt-2" : "block"}>{part}</span>
                ))}
              </h1>
              <div className="flex items-baseline gap-6 mb-8">
                <span className="font-display italic text-4xl text-text-primary">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-text-muted text-xl line-through">{formatPrice(product.originalPrice)}</span>
                )}
              </div>
              <p className="text-text-secondary text-sm leading-relaxed mb-12 uppercase tracking-widest font-medium">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="mb-12">
              <div className="flex justify-between items-end mb-6">
                <span className="label-text">Select Size</span>
                <span className="text-[10px] tracking-widest font-bold uppercase underline underline-offset-4 cursor-pointer hover:text-accent">Size Guide</span>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 border text-xs font-bold transition-all ${
                      selectedSize === size ? "bg-accent border-accent text-white" : "border-kronos-border hover:border-accent"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-4 mb-16">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || isAdding}
                className="btn-primary w-full py-6 text-base"
              >
                {isAdding ? "Adding..." : selectedSize ? "Add to Bag" : "Select Size First"}
                {!isAdding && selectedSize && <ShoppingBag size={20} className="ml-3" />}
              </button>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col items-center p-4 bg-surface gap-2 text-center">
                  <Truck size={16} className="text-text-muted" />
                  <span className="text-[8px] tracking-[0.2em] font-bold uppercase">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-surface gap-2 text-center">
                  <RotateCcw size={16} className="text-text-muted" />
                  <span className="text-[8px] tracking-[0.2em] font-bold uppercase">7 Day Returns</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-surface gap-2 text-center">
                  <ShieldCheck size={16} className="text-text-muted" />
                  <span className="text-[8px] tracking-[0.2em] font-bold uppercase">Secure Checkout</span>
                </div>
              </div>
            </div>

            {/* Details Accordion */}
            <div className="border-t border-kronos-border pt-8 space-y-8">
              <div>
                <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase mb-4">The Specs</h4>
                <ul className="text-[10px] tracking-widest text-text-muted uppercase space-y-2 font-bold">
                  <li>— 380 GSM HEAVYWEIGHT COTTON</li>
                  <li>— OVERSIZED / BOXY FIT</li>
                  <li>— REINFORCED STITCHING</li>
                  <li>— BIO-WASHED FOR SOFTNESS</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
