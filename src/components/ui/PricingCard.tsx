"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PricingCardProps {
  duration: string;
  price: string;
  description?: string;
  badge?: string;
  highlighted?: boolean;
  index: number;
}

export function PricingCard({
  duration,
  price,
  description,
  badge,
  highlighted = false,
  index,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "80px" }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className={`relative rounded-2xl p-5 sm:p-6 lg:p-10 ${
        highlighted
          ? "bg-navy text-white shadow-premium-lg lg:scale-105 border-2 border-gold"
          : "bg-white border border-navy-100 shadow-premium hover:shadow-premium-lg hover:border-gold/30"
      } transition-all duration-300`}
    >
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-navy text-sm font-bold rounded-full">
          {badge}
        </span>
      )}
      <div className="text-center">
        <p className={`text-lg font-semibold ${highlighted ? "text-gold" : "text-navy-600"}`}>
          {duration}
        </p>
        <p className={`mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold ${highlighted ? "text-white" : "text-navy"}`}>
          {price}
        </p>
        {description && (
          <p
            className={`mt-3 text-sm ${highlighted ? "text-navy-200" : "text-navy-600"}`}
          >
            {description}
          </p>
        )}
        <Link
          href="/contact"
          className={`mt-4 sm:mt-6 inline-block w-full py-3.5 rounded-lg font-semibold transition-all duration-200 min-h-[48px] flex items-center justify-center active:opacity-90 ${
            highlighted
              ? "bg-gold text-navy hover:bg-gold-400"
              : "bg-navy text-white hover:bg-navy-600"
          }`}
        >
          Get Started
        </Link>
      </div>
    </motion.div>
  );
}
