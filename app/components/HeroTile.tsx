"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-gradient-to-br from-blue-900 to-gray-800 rounded-xl p-8 mb-6 border border-blue-800"
    >
      <h1 className="text-4xl font-bold mb-2">
        Welcome back, Kajal! 👋
      </h1>
      <p className="text-gray-300 text-lg">
        Keep learning every day!
      </p>
      <div className="mt-4 flex items-center gap-2">
        <span className="text-2xl">🔥</span>
        <span className="text-xl font-semibold text-orange-400">
          7 Day Streak!
        </span>
      </div>
    </motion.div>
  );
}