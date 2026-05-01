"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function EditorialBanner() {
  return (
    <section className="relative h-[55vh] w-full overflow-hidden">
      <Image
        src="/images/products/product-1-model-front.webp"
        alt="Editorial Campaign"
        fill
        className="object-cover object-top"
      />
      {/* Dark tint */}
      <div className="absolute inset-0 bg-black/5" />
      
      <div className="absolute bottom-12 left-8 lg:left-16">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-white text-[10px] uppercase tracking-[4px] mb-2 block font-semibold"
        >
          KRONOS
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-white font-display text-[32px] lg:text-[52px] leading-tight uppercase"
        >
          BUILT DIFFERENT.
        </motion.h2>
      </div>
    </section>
  );
}
