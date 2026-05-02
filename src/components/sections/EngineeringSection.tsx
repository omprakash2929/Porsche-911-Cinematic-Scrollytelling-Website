"use client";

import { motion } from "framer-motion";

export default function EngineeringSection() {
  return (
    <section id="engineering" className="relative h-[150vh] flex items-center z-10 pointer-events-none px-6 md:px-24">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ margin: "-20%" }}
        className="max-w-xl"
      >
        <div className="w-12 h-1 bg-porsche-red mb-8"></div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
          Precision in<br />every component.
        </h2>
        <p className="text-lg text-white/80 font-light mb-4 leading-relaxed">
          From aerodynamic efficiency to structural rigidity, every detail is engineered for performance.
        </p>
        <p className="text-lg text-white/60 font-light leading-relaxed">
          Lightweight materials and motorsport-inspired architecture create an uncompromising driving experience.
        </p>
      </motion.div>
    </section>
  );
}
