"use client";

import { motion } from "framer-motion";

const products = [
  {
    name: "RAHU Growth Toolkit",
    price: "₹2,999",
    desc: "Curated resources for system-driven sales growth.",
  },
  {
    name: "Networking Essentials Pack",
    price: "₹1,499",
    desc: "Everything you need to make meaningful connections.",
  },
  {
    name: "Export-Import Guide",
    price: "₹999",
    desc: "Step-by-step guide to going global.",
  },
];

export default function ShopPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-navy-gold text-white py-16 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Shop for a Cause – Business With Purpose</h1>
            <p className="mt-4 sm:mt-6 text-base sm:text-xl text-navy-200 max-w-3xl">
              RAHU E-Commerce promotes meaningful products while supporting social causes. Every
              purchase contributes to supporting entrepreneurs, empowering communities, and
              creating sustainable impact.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 max-w-2xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">Our Impact</h2>
            <p className="mt-4 text-navy-600">
              Shop with purpose. Grow with impact.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-navy-50 rounded-2xl overflow-hidden border border-navy-100 hover:border-gold/30 hover:shadow-premium transition-all"
              >
                <div className="h-56 bg-gradient-to-br from-navy/20 to-gold/10 flex items-center justify-center">
                  <span className="text-6xl text-gold/30">🛒</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy group-hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-navy-600 text-sm">{product.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-gold">{product.price}</span>
                    <button className="px-4 py-3 bg-navy text-white text-sm font-semibold rounded-lg hover:bg-navy-600 transition-colors min-h-[48px] w-full sm:w-auto active:bg-navy-700">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
