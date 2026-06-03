"use client";

import { motion } from "framer-motion";
import { Home, BookOpen, Activity, Settings } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home" },
  { icon: BookOpen, label: "Courses" },
  { icon: Activity, label: "Activity" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <motion.nav
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="fixed left-0 top-0 h-screen w-16 bg-gray-900 flex flex-col items-center py-8 gap-8 border-r border-gray-800"
    >
      {navItems.map((item, i) => (
        <motion.button
          key={i}
          whileHover={{ scale: 1.1 }}
          className="p-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800"
        >
          <item.icon size={20} />
        </motion.button>
      ))}
    </motion.nav>
  );
}