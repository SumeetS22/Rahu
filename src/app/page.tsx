"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionCard } from "@/components/ui/SectionCard";
import { PricingCard } from "@/components/ui/PricingCard";

const salesBullets = [
  "Clear positioning of your business",
  "Qualified lead generation",
  "Sales strategy & conversion support",
  "Referral-based business opportunities",
  "Consistent growth tracking",
];

const podcastBenefits = [
  "Build credibility and trust",
  "Reach a wider audience",
  "Position themselves as thought leaders",
  "Attract high-quality clients and partners",
];

const adFeatures = [
  "Strategic campaign planning",
  "Targeted audience selection",
  "Ad creatives & copy support",
  "Performance tracking & optimisation",
];

const exportFeatures = [
  "Global market access",
  "Buyer & supplier connections",
  "Business networking across countries",
  "Trade guidance and growth support",
];

const devServices = [
  "Business websites",
  "E-commerce platforms",
  "Custom software solutions",
  "Mobile applications",
];

const networkingBenefits = [
  "Warm referrals",
  "Strategic partnerships",
  "Knowledge exchange",
  "Long-term business relationships",
];

const eventBenefits = [
  "Connect with decision-makers",
  "Explore collaborations",
  "Build trust faster",
  "Learn from industry leaders",
];

const pricingPlans = [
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

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-navy-gold text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23C9A227\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              The RAHU Experience
            </h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl lg:text-2xl text-navy-200 leading-relaxed">
              RAHU is a next-generation business growth ecosystem designed for entrepreneurs,
              startups, and companies who want predictable sales growth, powerful networking, and
              global business exposure — all under one platform.
            </p>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-navy-300">
              RAHU is not a service provider. It is a growth experience where business meets
              opportunity, authority, and results.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-400 transition-colors shadow-gold min-h-[48px] active:bg-gold-600"
                >
                  Apply Now
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-4 bg-white/10 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors backdrop-blur-sm min-h-[48px] active:bg-white/30"
                >
                  Explore Packages
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sales Growth Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy">
              Sales Growth That Is System-Driven
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-navy-600 max-w-2xl mx-auto px-2 sm:px-0">
              At RAHU, we focus on creating a structured growth system for your business — not random
              leads or short-term marketing.
            </p>
          </motion.div>
          <SectionCard title="Our sales growth model includes:" index={0}>
            <ul className="space-y-4">
              {salesBullets.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-navy-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-600 font-medium">
              Our goal is simple: help businesses grow faster, smarter, and sustainably.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Build Authority Through Voice & Visibility" index={0}>
            <p className="text-navy-600 mb-6">
              RAHU Podcast gives your brand a powerful voice. We feature founders, business
              leaders, and industry experts, helping them:
            </p>
            <ul className="grid sm:grid-cols-2 gap-4">
              {podcastBenefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 p-3 rounded-lg bg-white/50">
                  <span className="text-gold text-xl">✓</span>
                  <span className="font-medium text-navy">{benefit}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-600 font-medium">
              Your story becomes your strongest sales asset.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Paid Advertisement Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Performance-Focused Advertising" index={0}>
            <p className="text-navy-600 mb-6">
              RAHU offers result-oriented paid advertising solutions designed to generate quality
              leads and brand visibility. Our paid advertising includes:
            </p>
            <ul className="space-y-4">
              {adFeatures.map((feature, i) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className="text-navy-600">{feature}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-600 font-medium">
              We focus on ROI-driven advertising, not just impressions.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Export-Import Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Expand Beyond Borders" index={0}>
            <p className="text-navy-600 mb-6">
              RAHU supports businesses looking to explore international markets. Our export-import
              assistance helps you with:
            </p>
            <ul className="space-y-3">
              {exportFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="text-gold">→</span>
                  <span className="text-navy-600">{feature}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-600 font-medium">
              We simplify global business expansion for you.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Web & Software Development Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Technology That Supports Growth" index={0}>
            <p className="text-navy-600 mb-6">
              We provide reliable digital solutions to strengthen your business foundation. Our
              services include:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {devServices.map((service) => (
                <div
                  key={service}
                  className="p-4 rounded-xl bg-navy-50 border border-navy-100 hover:border-gold/30 transition-colors"
                >
                  <span className="font-semibold text-navy">{service}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-navy-600 font-medium">
              All solutions are designed to improve visibility, efficiency, and scalability.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Business Networking Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Grow With the Right Connections" index={0}>
            <p className="text-navy-600 mb-6">
              RAHU connects you with serious, growth-oriented business owners and professionals.
              Through curated business networks, members benefit from:
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {networkingBenefits.map((benefit, i) => (
                <div
                  key={benefit}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-bold">{i + 1}</span>
                  </div>
                  <span className="font-medium text-navy">{benefit}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-navy-600 font-medium">
              Because the right network creates the right growth.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Networking Events Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Where Opportunities Meet People" index={0}>
            <p className="text-navy-600 mb-6">
              RAHU organises virtual and physical networking events for its members. These events
              help you:
            </p>
            <ul className="space-y-4">
              {eventBenefits.map((benefit, i) => (
                <li key={benefit} className="flex items-center gap-3 text-navy-600">
                  <span className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-white text-xs font-bold">
                    {i + 1}
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              href="/events"
              className="mt-6 inline-flex items-center text-gold font-semibold hover:text-gold-600 transition-colors"
            >
              View Upcoming Events →
            </Link>
          </SectionCard>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy">Our Packages – All-in-One Benefits</h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-navy-600 max-w-2xl mx-auto px-2 sm:px-0">
              Choose the plan that fits your growth ambitions
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {pricingPlans.map((plan) => (
              <PricingCard
                key={plan.duration}
                duration={plan.duration}
                price={plan.price}
                description={plan.description}
                badge={plan.badge}
                highlighted={plan.highlighted}
                index={plan.index}
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mt-10 text-center text-navy-600 text-sm space-y-1"
          >
            <p>✔ 100% money-back guarantee if no measurable results are achieved.</p>
            <p>✔ Built for serious businesses committed to growth.</p>
          </motion.div>
        </div>
      </section>

      {/* Shop for a Cause Section */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy">
              Shop for a Cause – Business With Purpose
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-navy-600 leading-relaxed">
              RAHU E-Commerce promotes meaningful products while supporting social causes. Every
              purchase contributes to:
            </p>
            <ul className="mt-4 text-navy-600 space-y-2 text-left max-w-md mx-auto">
              <li className="flex items-center gap-2">
                <span className="text-gold">•</span> Supporting entrepreneurs
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold">•</span> Empowering communities
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gold">•</span> Creating sustainable impact
              </li>
            </ul>
            <p className="mt-6 text-lg text-navy-600 font-medium">
              Shop with purpose. Grow with impact.
            </p>
            <Link
              href="/shop"
              className="mt-6 sm:mt-8 inline-flex items-center justify-center w-full sm:w-auto px-6 sm:px-8 py-4 bg-gold text-navy font-bold rounded-lg hover:bg-gold-600 transition-colors min-h-[48px] active:bg-gold-600"
            >
              Explore Shop
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final Note */}
      <section className="py-12 sm:py-16 lg:py-28 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed px-2 sm:px-0"
          >
            RAHU is not just a platform. It is a movement for businesses that want real growth,
            real networks, and real opportunities.
          </motion.p>
        </div>
      </section>
    </div>
  );
}
