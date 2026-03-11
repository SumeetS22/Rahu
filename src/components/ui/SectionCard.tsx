"use client";

import { motion } from "framer-motion";

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  index?: number;
  variant?: "gold" | "teal" | "purple";
}

export function SectionCard({ title, children, className = "", index = 0, variant = "gold" }: SectionCardProps) {
  const accentColors = {
    gold: "bg-gold",
    teal: "bg-teal",
    purple: "bg-purple",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "80px" }}
      transition={{ duration: 0.94, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-2xl p-6 sm:p-8 lg:p-10 border-white/10 ${className}`}
    >
      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-2">
        <span className={`w-1 h-8 ${accentColors[variant]} rounded-full`} />
        {title}
      </h3>
      {children}
    </motion.div>
  );
}
