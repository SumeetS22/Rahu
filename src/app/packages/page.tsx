"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PricingCard } from "@/components/ui/PricingCard";

const packages = [
  {
    duration: "3 Months",
    price: "₹50,000",
    description: "Ideal for businesses starting their growth journey with RAHU. Includes access to core services, networking, and growth guidance.",
    index: 0,
  },
  {
    duration: "6 Months",
    price: "₹80,000",
    description: "Designed for businesses aiming for consistent visibility, lead flow, and networking opportunities with deeper engagement.",
    index: 1,
  },
  {
    duration: "9 Months",
    price: "₹1,10,000",
    description: "Perfect for brands looking to strengthen authority, expand networks, and build long-term growth momentum.",
    index: 2,
  },
  {
    duration: "12 Months",
    price: "₹2,50,000",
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
  "Shop for a Cause access",
];

export default function PackagesPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-navy-gold text-white py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Growth Packages</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-navy-200 max-w-3xl">
              Choose a plan that aligns with your growth timeline. All packages include full access
              to the RAHU ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {packages.map((pkg) => (
              <PricingCard
                key={pkg.duration}
                duration={pkg.duration}
                price={pkg.price}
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
            className="mt-10 text-center text-navy-600 text-sm space-y-1"
          >
            <p>✔ 100% money-back guarantee if no measurable results are achieved.</p>
            <p>✔ Built for serious businesses committed to growth.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">What&apos;s Included</h2>
            <p className="mt-4 text-navy-600">Every package includes full ecosystem access</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inclusions.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-navy-100"
              >
                <span className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                  ✓
                </span>
                <span className="text-navy-600">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-navy">Ready to grow?</h2>
            <p className="mt-4 text-navy-600 mb-6">
              Apply now and get started with the RAHU ecosystem.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-600 transition-colors min-h-[48px] active:bg-gold-600"
            >
              Apply Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
