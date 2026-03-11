"use client";

import { motion } from "framer-motion";

const upcomingEvents = [
  {
    title: "RAHU Growth Summit 2026",
    date: "March 15, 2025",
    location: "Online",
    desc: "Connect with decision makers and explore collaborations with industry leaders.",
  },
  {
    title: "RAHU Growth Summit 2026",
    date: "March 28, 2025",
    location: "Online",
    desc: "An evening of warm referrals and strategic partnership opportunities.",
  },
  {
    title: "RAHU Growth Summit 2026",
    date: "April 10, 2025",
    location: "Online",
    desc: "Learn from experts about global market access and trade facilitation.",
  },
];

export default function EventsPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-mesh py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.13 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Events</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-white/80 max-w-3xl">
              Connect with decision makers, explore collaborations, and learn from leaders at our
              exclusive networking events.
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
            className="mb-16"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Upcoming Events</h2>
            <p className="mt-4 text-white/80">
              Join us at these curated events designed for growth-focused entrepreneurs.
            </p>
          </motion.div>
          <div className="space-y-8">
            {upcomingEvents.map((event, i) => (
              <motion.div
                key={`${event.title}-${event.date}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.19 }}
                className="flex flex-col lg:flex-row gap-4 sm:gap-6 p-5 sm:p-8 bg-dark-800/80 backdrop-blur rounded-2xl border border-white/10"
              >
                <div className="lg:w-48 flex-shrink-0">
                  <div className="w-full h-full min-h-[120px] bg-dark rounded-xl flex flex-col items-center justify-center text-white">
                    <span className="text-2xl font-bold text-gold">
                      {event.date.split(" ")[1].replace(",", "")}
                    </span>
                    <span className="text-sm">{event.date.split(" ")[0]}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white">{event.title}</h3>
                  <p className="mt-2 text-gold font-medium">{event.location}</p>
                  <p className="mt-3 text-white/80">{event.desc}</p>
                  <button className="mt-4 px-6 py-3 bg-gold text-dark font-semibold rounded-lg min-h-[48px] w-full sm:w-auto active:bg-gold-600">
                    Register
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
