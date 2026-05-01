"use client";

import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { EditorialBanner } from "@/components/home/EditorialBanner";
import { CustomiseCTA } from "@/components/home/CustomiseCTA";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <Marquee />
      <ProductGrid />
      <CustomiseCTA />
    </motion.div>
  );
}
