"use client";

import { motion } from "framer-motion";

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  index?: number;
}

export function SectionCard({ title, children, className = "", index = 0 }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "80px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`bg-white rounded-2xl p-5 sm:p-6 lg:p-10 shadow-premium border border-navy-100 hover:shadow-premium-lg hover:border-gold/20 transition-all duration-300 ${className}`}
    >
      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-navy mb-4 sm:mb-6 flex items-center gap-2">
        <span className="w-1 h-8 bg-gold rounded-full" />
        {title}
      </h3>
      {children}
    </motion.div>
  );
}
