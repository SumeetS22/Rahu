"use client";

import { motion } from "framer-motion";

const blogPosts = [
  {
    title: "5 Ways to Build Authority Through Podcasting",
    excerpt: "Learn how to position yourself as a thought leader and attract high-quality clients.",
    date: "Feb 10, 2025",
    category: "Podcast",
  },
  {
    title: "System-Driven Sales: A Framework for Predictable Growth",
    excerpt: "Discover the systems that help businesses achieve consistent, measurable growth.",
    date: "Feb 5, 2025",
    category: "Sales",
  },
  {
    title: "Export-Import 101: Taking Your Business Global",
    excerpt: "A beginner's guide to accessing global markets and connecting with international buyers.",
    date: "Jan 28, 2025",
    category: "Export",
  },
];

const podcastEpisodes = [
  { title: "Ep. 12: Scaling with Systems", guest: "Featured Entrepreneur" },
  { title: "Ep. 11: The Power of Networking", guest: "Industry Leader" },
  { title: "Ep. 10: Advertising That Converts", guest: "Marketing Expert" },
];

export default function BlogPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-mesh py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.13 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Blog & Podcast</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-white/80 max-w-3xl">
              Build authority through voice and visibility. Insights, strategies, and conversations
              for growth-focused entrepreneurs.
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
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Latest Articles</h2>
            <p className="mt-4 text-white/80">
              Strategies and insights to accelerate your business growth.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.19 }}
                className="bg-dark-800/80 backdrop-blur rounded-2xl overflow-hidden border border-white/10"
              >
                <div className="h-48 bg-dark/50" />
                <div className="p-6">
                  <span className="text-sm font-medium text-gold">{post.category}</span>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-white/80 text-sm">{post.excerpt}</p>
                  <p className="mt-4 text-sm text-white/60">{post.date}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">RAHU Podcast</h2>
            <p className="mt-4 text-white/80">
              Build credibility and trust. Reach a wider audience. Position as a thought leader.
            </p>
          </motion.div>
          <div className="space-y-6">
            {podcastEpisodes.map((ep, i) => (
              <motion.div
                key={ep.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.19 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 sm:p-6 bg-dark-700/80 backdrop-blur rounded-xl border border-white/10"
              >
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold text-2xl">▶</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">{ep.title}</h3>
                  <p className="text-sm text-white/80">{ep.guest}</p>
                </div>
                <button className="px-6 py-3 bg-gold text-dark font-semibold rounded-lg min-h-[48px] w-full sm:w-auto active:bg-gold-600">
                  Listen
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
