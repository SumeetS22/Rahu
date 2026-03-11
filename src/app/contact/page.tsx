"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="relative overflow-hidden gradient-mesh py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.13 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Apply Now</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-white/80 max-w-3xl">
              Ready to join the RAHU ecosystem? Fill out the form below and our team will get in
              touch with you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-dark-800/80 backdrop-blur rounded-2xl border border-white/10"
            >
              <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-gold">✓</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white">Thank You!</h2>
              <p className="mt-4 text-white/80">
                We&apos;ve received your application. Our team will reach out to you within 24-48
                hours.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  inputMode="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white/90 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="+91 6207961106"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-white/90 mb-2">
                  Company / Business
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="Your company name"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none min-h-[120px] text-base"
                  placeholder="Tell us about your business and growth goals..."
                />
              </div>
              <motion.button
                type="submit"
                className="w-full py-4 bg-gold text-dark font-bold rounded-lg min-h-[52px] active:bg-gold-600"
              >
                Submit Application
              </motion.button>
            </motion.form>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium text-gold">Email</p>
              <a href="mailto:info@rahubusiness.com" className="mt-2 text-white font-semibold block py-2 min-h-[44px] active:text-gold">
                info@rahubusiness.com
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium text-gold">Phone</p>
              <a href="tel:+916207961106" className="mt-2 text-white font-semibold block py-2 min-h-[44px] active:text-gold">
                +91 6207961106 / 9340968782
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium text-gold">Office</p>
              <p className="mt-2 text-white font-semibold">Delhi, India</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
