"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/products";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, total } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/30 z-[100]"
          />

          <motion.div
            initial={{ translateX: "100%" }}
            animate={{ translateX: 0 }}
            exit={{ translateX: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full lg:w-[420px] bg-white z-[101] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="font-display text-[16px] uppercase tracking-widest">
                YOUR BAG ({items.length})
              </h2>
              <button onClick={closeCart} className="text-text-muted hover:text-black transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <p className="text-text-muted text-[11px] uppercase tracking-widest mb-8">
                    Your bag is empty
                  </p>
                  <button onClick={closeCart} className="btn-primary w-full">
                    START SHOPPING
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id + item.size} className="flex gap-4">
                    <div className="relative w-[72px] aspect-[3/4] bg-surface overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-[12px] font-body uppercase tracking-wider font-normal text-black">
                            {item.name}
                          </h3>
                          <span className="text-[13px] font-medium text-black">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                        <p className="text-[11px] text-text-muted uppercase tracking-wider">
                          SIZE: {item.size}
                        </p>
                        {item.isCustom && (
                          <p className="text-[9px] text-text-muted uppercase tracking-widest mt-1">
                            CUSTOM DESIGN
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-black transition-colors">
                            <Minus size={14} strokeWidth={1.5} />
                          </button>
                          <span className="text-[13px] font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-black transition-colors">
                            <Plus size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-text-muted hover:text-black transition-colors"
                        >
                          <X size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-border space-y-6 bg-white">
                <div className="flex justify-between text-[13px] uppercase tracking-widest font-semibold text-black">
                  <span>Subtotal</span>
                  <span>{formatPrice(total())}</span>
                </div>
                <p className="text-[11px] text-text-muted text-center uppercase tracking-wider">
                  Free shipping above ₹1,999
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-primary w-full py-5 text-sm"
                >
                  CHECKOUT &rarr;
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
