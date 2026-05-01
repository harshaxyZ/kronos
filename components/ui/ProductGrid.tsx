"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { products } from "@/lib/products";

export function ProductGrid() {
  return (
    <section id="collection" className="py-24 bg-surface">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <header className="mb-16 text-center">
          <span className="text-[10px] tracking-[0.4em] text-text-muted uppercase mb-3 block">
            SIGNATURE COLLECTION
          </span>
          <h2 className="font-display text-[32px] text-black uppercase tracking-tight">
            SS25 DROP
          </h2>
        </header>

        {/* Increased Gap - FIX 5 */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-[10px] lg:gap-[20px]">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-surface"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
