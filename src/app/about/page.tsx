"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-mesh py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.13 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">About Us</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-white/80 max-w-3xl">
              RAHU is built with a vision to empower businesses through growth-focused networking,
              technology, and strategic support.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Leadership</h2>
              <p className="mt-6 text-white/80 leading-relaxed">
                RAHU is guided by experienced professionals who understand modern business
                challenges and global opportunities.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Founder&apos;s Story</h2>
              <p className="mt-6 text-white/80 leading-relaxed">
                RAHU was founded with a clear mission — to create a platform where businesses
                don&apos;t struggle alone, but grow together through trust, systems, and connections.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">RAHU Foundation</h2>
            <p className="mt-6 text-white/80 leading-relaxed max-w-3xl">
              Through RAHU Foundation, we support social impact initiatives, ethical business
              practices, and community development.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Blogs & Podcasts</h2>
            <p className="mt-6 text-white/80 leading-relaxed mb-8">
              Our blog and podcast sections share:
            </p>
            <ul className="space-y-3 text-white/80">
              {[
                "Business insights",
                "Growth strategies",
                "Founder experiences",
                "Practical knowledge",
              ].map((item, i) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-white/80">
              Learning is a continuous part of the RAHU journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Tips & Knowledge</h2>
            <p className="mt-6 text-white/80 leading-relaxed max-w-3xl">
              Actionable tips, growth hacks, and real-world business advice to help entrepreneurs
              make better decisions.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
