"use client";

import { motion } from "framer-motion";

interface Course {
  id: number;
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500"
    >
      <h2 className="text-xl font-semibold mb-4">{course.title}</h2>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${course.progress}%` }}
          transition={{ duration: 1, delay: index * 0.1 }}
          className="bg-blue-500 h-2 rounded-full"
        />
      </div>
      <p className="text-gray-400 mt-2 text-sm">{course.progress}% complete</p>
    </motion.div>
  );
}