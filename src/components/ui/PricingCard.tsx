"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PricingCardProps {
  duration: string;
  description?: string;
  badge?: string;
  highlighted?: boolean;
  index: number;
}

export function PricingCard({
  duration,
  description,
  badge,
  highlighted = false,
  index,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "80px" }}
      transition={{ duration: 0.94, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col h-full rounded-2xl p-6 sm:p-8 lg:p-10 ${
        highlighted
          ? "bg-gradient-to-b from-dark-600 to-dark-700 border-2 border-gold shadow-gold-glow lg:scale-105"
          : "glass border border-white/10"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-gold to-gold-400 text-dark text-sm font-bold rounded-full">
          {badge}
        </span>
      )}
      <div className={`flex flex-col flex-1 text-center ${badge ? "pt-6" : ""}`}>
        <p className={`text-lg font-semibold ${highlighted ? "text-gold" : "text-white/80"}`}>
          {duration}
        </p>
        {description && (
          <p
            className={`mt-3 sm:mt-4 text-sm flex-1 ${highlighted ? "text-white/70" : "text-white/60"}`}
          >
            {description}
          </p>
        )}
        <Link
          href="/contact"
          className={`mt-4 sm:mt-6 inline-block w-full py-3.5 rounded-xl font-semibold min-h-[48px] flex items-center justify-center shrink-0 ${
            highlighted
              ? "bg-gradient-to-r from-gold to-gold-400 text-dark"
              : "bg-white/10 text-white border border-white/20"
          }`}
        >
          Get Started
        </Link>
      </div>
    </motion.div>
  );
}
