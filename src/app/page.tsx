"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionCard } from "@/components/ui/SectionCard";

const stats = [
  { value: "50+", label: "Businesses" },
  { value: "₹2Cr+", label: "Revenue Generated" },
  { value: "10+", label: "Events" },
];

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

export default function HomePage() {
  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-mesh grain min-h-[90vh] flex items-center">
        {/* Floating orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/18 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal/18 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple/18 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight overflow-hidden">
                <span className="text-gradient-gold block">The RAHU</span>
                <span className="text-white block">Experience</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                RAHU is a next-generation business growth ecosystem designed for entrepreneurs,
                startups, and companies who want predictable sales growth, powerful networking, and
                global business exposure — all under one platform.
              </p>
              <p className="mt-4 text-base text-white/60">
                RAHU is not a service provider. It is a growth experience where business meets
                opportunity, authority, and results.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-gold to-gold-400 text-dark font-bold rounded-xl min-h-[52px]"
                >
                  Apply Now
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center px-8 py-4 glass text-white font-semibold rounded-xl min-h-[52px] border-gold/30"
                >
                  Explore Packages
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 lg:mt-24 grid grid-cols-3 gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-gradient-gold">{stat.value}</p>
                <p className="mt-1 text-sm sm:text-base text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sales Growth Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.74, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Sales Growth That Is System-Driven
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              At RAHU, we focus on creating a structured growth system for your business — not random
              leads or short-term marketing.
            </p>
          </motion.div>
          <SectionCard title="Our sales growth model includes:" index={0}>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.19 } } }}
              className="space-y-4"
            >
              {salesBullets.map((item) => (
                <motion.li
                  key={item}
                  variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-white/80">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
            <p className="mt-6 text-white/70 font-medium">
              Our goal is simple: help businesses grow faster, smarter, and sustainably.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Build Authority Through Voice & Visibility" index={0} variant="teal">
            <p className="text-white/80 mb-6">
              RAHU Podcast gives your brand a powerful voice. We feature founders, business
              leaders, and industry experts, helping them:
            </p>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.19 } } }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {podcastBenefits.map((benefit) => (
                <motion.li
                  key={benefit}
                  variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
                  className="flex items-center gap-3 p-3 rounded-lg glass"
                >
                  <span className="text-teal text-xl">✓</span>
                  <span className="font-medium text-white/90">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>
            <p className="mt-6 text-white/70 font-medium">
              Your story becomes your strongest sales asset.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Paid Advertisement Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Performance-Focused Advertising" index={0}>
            <p className="text-white/80 mb-6">
              RAHU offers result-oriented paid advertising solutions designed to generate quality
              leads and brand visibility. Our paid advertising includes:
            </p>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.19 } } }}
              className="space-y-4"
            >
              {adFeatures.map((feature, i) => (
                <motion.li
                  key={feature}
                  variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                  className="flex items-center gap-3"
                >
                  <span className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className="text-white/80">{feature}</span>
                </motion.li>
              ))}
            </motion.ul>
            <p className="mt-6 text-white/70 font-medium">
              We focus on ROI-driven advertising, not just impressions.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Export-Import Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Expand Beyond Borders" index={0} variant="purple">
            <p className="text-white/80 mb-6">
              RAHU supports businesses looking to explore international markets. Our export-import
              assistance helps you with:
            </p>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
              className="space-y-3"
            >
              {exportFeatures.map((feature) => (
                <motion.li
                  key={feature}
                  variants={{ hidden: { opacity: 0, x: -15 }, visible: { opacity: 1, x: 0 } }}
                  className="flex items-center gap-3"
                >
                  <span className="text-teal">→</span>
                  <span className="text-white/80">{feature}</span>
                </motion.li>
              ))}
            </motion.ul>
            <p className="mt-6 text-white/70 font-medium">
              We simplify global business expansion for you.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Web & Software Development Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Technology That Supports Growth" index={0}>
            <p className="text-white/80 mb-6">
              We provide reliable digital solutions to strengthen your business foundation. Our
              services include:
            </p>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.19 } } }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {devServices.map((service) => (
                <motion.div
                  key={service}
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  className="p-4 rounded-xl glass"
                >
                  <span className="font-semibold text-white">{service}</span>
                </motion.div>
              ))}
            </motion.div>
            <p className="mt-6 text-white/70 font-medium">
              All solutions are designed to improve visibility, efficiency, and scalability.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Business Networking Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Grow With the Right Connections" index={0} variant="teal">
            <p className="text-white/80 mb-6">
              RAHU connects you with serious, growth-oriented business owners and professionals.
              Through curated business networks, members benefit from:
            </p>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.19 } } }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {networkingBenefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  variants={{ hidden: { opacity: 0, rotateX: -10 }, visible: { opacity: 1, rotateX: 0 } }}
                  className="flex items-center gap-4 p-4 rounded-xl glass"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-bold">{i + 1}</span>
                  </div>
                  <span className="font-medium text-white/90">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>
            <p className="mt-6 text-white/70 font-medium">
              Because the right network creates the right growth.
            </p>
          </SectionCard>
        </div>
      </section>

      {/* Networking Events Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionCard title="Where Opportunities Meet People" index={0}>
            <p className="text-white/80 mb-6">
              RAHU organises virtual and physical networking events for its members. These events
              help you:
            </p>
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.19 } } }}
              className="space-y-4"
            >
              {eventBenefits.map((benefit, i) => (
                <motion.li
                  key={benefit}
                  variants={{ hidden: { opacity: 0, x: 10 }, visible: { opacity: 1, x: 0 } }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <span className="w-6 h-6 rounded-full bg-gold flex items-center justify-center text-dark text-xs font-bold">
                    {i + 1}
                  </span>
                  {benefit}
                </motion.li>
              ))}
            </motion.ul>
            <Link
              href="/events"
              className="mt-6 inline-flex items-center text-gold font-semibold"
            >
              View Upcoming Events →
            </Link>
          </SectionCard>
        </div>
      </section>

      {/* Final Note */}
      <section className="py-16 sm:py-24 lg:py-32 bg-dark gradient-mesh">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "80px" }}
            transition={{ duration: 0.74, ease: "easeOut" }}
            className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-white/90 leading-relaxed"
          >
            RAHU is not just a platform. It is a movement for businesses that want real growth,
            real networks, and real opportunities.
          </motion.p>
        </div>
      </section>
    </div>
  );
}
