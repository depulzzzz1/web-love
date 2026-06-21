
"use client";

import { motion } from "framer-motion";

export function SpecialMessage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-pink-rose overflow-hidden relative">
      {/* Decorative Hearts */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute text-white pointer-events-none"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 100 + 50}px`
          }}
        >
          ❤️
        </motion.div>
      ))}

      <div className="container mx-auto px-4 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-6xl font-headline font-bold text-white leading-relaxed"
          >
            "You are my favorite chapter, <br />
            my happiest memory, <br />
            and my sweetest future."
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-12 text-6xl"
          >
            ❤️
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
