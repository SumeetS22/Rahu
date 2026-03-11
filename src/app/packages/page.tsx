"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PricingCard } from "@/components/ui/PricingCard";

const packages = [
  {
    duration: "3 Months",
    description: "Ideal for businesses starting their growth journey with RAHU. Includes access to core services, networking, and growth guidance.",
    index: 0,
  },
  {
    duration: "6 Months",
    description: "Designed for businesses aiming for consistent visibility, lead flow, and networking opportunities with deeper engagement.",
    index: 1,
  },
  {
    duration: "9 Months",
    description: "Perfect for brands looking to strengthen authority, expand networks, and build long-term growth momentum.",
    index: 2,
  },
  {
    duration: "12 Months",
    description: "A complete growth partnership with priority access to all RAHU benefits.",
    badge: "Complete Growth Partnership",
    highlighted: true,
    index: 3,
  },
];

const inclusions = [
  "Sales growth systems & lead generation",
  "Podcast & thought leadership support",
  "Paid advertising strategy & execution",
  "Export-import facilitation",
  "Web & software development",
  "Business networking & events",
];

export default function PackagesPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-mesh py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.13 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Growth Packages</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-white/80 max-w-3xl">
              Choose a plan that aligns with your growth timeline. All packages include full access
              to the RAHU ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-stretch">
            {packages.map((pkg) => (
              <PricingCard
                key={pkg.duration}
                duration={pkg.duration}
                description={pkg.description}
                badge={pkg.badge}
                highlighted={pkg.highlighted}
                index={pkg.index}
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 text-center text-white/70 text-sm space-y-1"
          >
            <p>✔ 100% money-back guarantee if no measurable results are achieved.</p>
            <p>✔ Built for serious businesses committed to growth.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">What&apos;s Included</h2>
            <p className="mt-4 text-white/80">Every package includes full ecosystem access</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inclusions.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 bg-dark-700/80 backdrop-blur rounded-xl border border-white/10"
              >
                <span className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                  ✓
                </span>
                <span className="text-white/80">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-bold text-white">Want detailed package information?</h2>
            <p className="mt-4 text-white/80 mb-6">
              Contact us to get full details on our packages and find what&apos;s right for your business.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-4 bg-gold text-dark font-bold rounded-lg min-h-[48px] active:bg-gold-600"
            >
              Request Package Information
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
