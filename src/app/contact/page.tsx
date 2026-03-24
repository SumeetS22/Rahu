"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const body = {
        name: formData.get("name") ?? "",
        email: formData.get("email") ?? "",
        phone: formData.get("phone") ?? "",
        city: formData.get("city") ?? "",
        company: formData.get("company") ?? "",
        industry: formData.get("industry") ?? "",
        website: formData.get("website") ?? "",
        goal: formData.get("goal") ?? "",
        message: formData.get("message") ?? "",
      };

      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg =
          typeof data.error === "string" && data.error.length > 0
            ? data.error
            : "Failed to submit. Please try again.";
        throw new Error(msg);
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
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
                Application submitted successfully. We&apos;ve sent a confirmation email to your
                address. Our team will contact you soon.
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
                  placeholder="Enter your full name"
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
                  placeholder="Enter your Email"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white/90 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-white/90 mb-2">
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="Enter your city"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-white/90 mb-2">
                  Company/Business
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="Enter your company or business name"
                />
              </div>
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-white/90 mb-2">
                  Industry
                </label>
                <input
                  type="text"
                  id="industry"
                  name="industry"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="Enter your industry"
                />
              </div>
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-white/90 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  inputMode="url"
                  id="website"
                  name="website"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="https://yourwebsite.com"
                />
              </div>
              <div>
                <label htmlFor="goal" className="block text-sm font-medium text-white/90 mb-2">
                  Primary Goal
                </label>
                <input
                  type="text"
                  id="goal"
                  name="goal"
                  className="w-full px-4 py-3.5 rounded-lg border border-white/20 bg-dark-800/50 text-white placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all min-h-[48px] text-base"
                  placeholder="What is your primary goal with RAHU?"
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
              {error && (
                <p className="text-red-400 text-sm">{error}</p>
              )}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gold text-dark font-bold rounded-lg min-h-[52px] active:bg-gold-600 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting..." : "Submit Application"}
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
