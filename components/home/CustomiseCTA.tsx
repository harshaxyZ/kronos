import Link from "next/link";
import { motion } from "framer-motion";

export function CustomiseCTA() {
  return (
    <section className="bg-white py-24 text-center px-6">
      <motion.h2 
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-display text-[40px] text-black uppercase mb-3"
      >
        MAKE IT YOURS
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-text-secondary font-body text-[14px] font-light mb-10 max-w-[400px] mx-auto"
      >
        Design your own Kronos piece. Pick the base, add your mark.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Link href="/customise" className="btn-primary">
          START CUSTOMISING &rarr;
        </Link>
      </motion.div>
    </section>
  );
}
