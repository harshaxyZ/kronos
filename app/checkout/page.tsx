"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/products";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const [isSuccess, setIsSuccess] = useState(false);
  const [payment, setPayment] = useState("upi");
  const [isSummaryOpen, setIsSummaryOpen] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
    window.scrollTo(0, 0);
  };

  const shipping = total() > 1999 ? 0 : 99;
  const finalTotal = total() + shipping;

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 bg-white px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <CheckCircle2 size={64} className="text-black mx-auto mb-8" strokeWidth={1} />
          <h1 className="font-display text-[32px] uppercase tracking-tight mb-4">ORDER CONFIRMED.</h1>
          <p className="text-text-secondary font-body text-[14px] font-light mb-10 leading-relaxed">
            Thank you for your order. We've sent a confirmation email to your inbox. 
            Order ID: <span className="font-bold text-text-primary">#KRN-{Math.floor(Math.random() * 90000) + 10000}</span>.
          </p>
          <Link href="/" className="btn-primary w-full py-5">
            CONTINUE SHOPPING
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 bg-white px-6">
        <h1 className="font-display text-[32px] mb-8 uppercase tracking-tight">Your bag is empty.</h1>
        <Link href="/" className="btn-primary px-12">
          RETURN TO HOME
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white">
      <div className="max-w-[560px] mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex gap-4 text-[11px] text-text-muted uppercase tracking-widest mb-16">
          <span className="text-black font-bold">Details</span>
          <ChevronRight size={12} />
          <span>Payment</span>
          <ChevronRight size={12} />
          <span>Review</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-16">
          {/* Order Summary Collapsible */}
          <section className="border-b border-border pb-8">
            <button 
              type="button"
              onClick={() => setIsSummaryOpen(!isSummaryOpen)}
              className="w-full flex items-center justify-between font-display text-[20px] uppercase tracking-tight mb-6"
            >
              Order Summary ({items.length})
              {isSummaryOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            <AnimatePresence>
              {isSummaryOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-4"
                >
                  {items.map(item => (
                    <div key={item.id + item.size} className="flex gap-4 items-center">
                      <div className="w-16 aspect-[3/4] bg-surface flex-shrink-0">
                        <Image src={item.image} alt={item.name} width={64} height={85} className="object-contain p-1" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-[12px] uppercase tracking-wider font-medium">{item.name}</h4>
                        <p className="text-[10px] text-text-muted uppercase">Size: {item.size}</p>
                      </div>
                      <span className="text-[13px] font-medium">{formatPrice(item.price)}</span>
                    </div>
                  ))}
                  <div className="pt-6 space-y-2 border-t border-border mt-4">
                    <div className="flex justify-between text-[13px]">
                      <span className="text-text-secondary uppercase tracking-widest">Subtotal</span>
                      <span>{formatPrice(total())}</span>
                    </div>
                    <div className="flex justify-between text-[13px]">
                      <span className="text-text-secondary uppercase tracking-widest">Shipping</span>
                      <span className={shipping === 0 ? "text-green-600 font-bold" : ""}>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                    </div>
                    <div className="flex justify-between text-[16px] font-bold pt-2">
                      <span className="uppercase tracking-widest">Total</span>
                      <span>{formatPrice(finalTotal)}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Contact */}
          <section className="space-y-8">
            <h2 className="font-display text-[24px] uppercase tracking-tight">Contact</h2>
            <div className="grid grid-cols-2 gap-4">
              <input required className="input-field col-span-1" placeholder="FIRST NAME" />
              <input required className="input-field col-span-1" placeholder="LAST NAME" />
              <input required type="email" className="input-field col-span-2" placeholder="EMAIL ADDRESS" />
              <input required type="tel" className="input-field col-span-2" placeholder="PHONE NUMBER" />
            </div>
          </section>

          {/* Shipping */}
          <section className="space-y-8">
            <h2 className="font-display text-[24px] uppercase tracking-tight">Shipping</h2>
            <div className="grid grid-cols-2 gap-4">
              <input required className="input-field col-span-2" placeholder="ADDRESS LINE 1" />
              <input className="input-field col-span-2" placeholder="ADDRESS LINE 2" />
              <input required className="input-field col-span-1" placeholder="CITY" />
              <input required className="input-field col-span-1" placeholder="PIN CODE" />
            </div>
          </section>

          {/* Payment */}
          <section className="space-y-8">
            <h2 className="font-display text-[24px] uppercase tracking-tight">Payment</h2>
            <div className="space-y-3">
              {[
                { id: "upi", label: "UPI" },
                { id: "card", label: "CREDIT / DEBIT CARD" },
                { id: "cod", label: "CASH ON DELIVERY" }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPayment(m.id)}
                  className={`w-full p-5 border text-left flex items-center gap-4 transition-colors ${payment === m.id ? "border-black bg-surface" : "border-border hover:border-black"}`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${payment === m.id ? "border-black" : "border-border"}`}>
                    {payment === m.id && <div className="w-2 h-2 bg-black rounded-full" />}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[2.5px]">{m.label}</span>
                </button>
              ))}
            </div>
          </section>

          <button type="submit" className="btn-primary w-full py-6 text-sm">
            PLACE ORDER &rarr;
          </button>
        </form>
      </div>
    </div>
  );
}
