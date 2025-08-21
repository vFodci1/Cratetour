"use client";

import { motion } from "framer-motion";

export default function StickerCard({
  title,
  releaseId,
}: {
  title: string;
  releaseId: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-br from-gray-800 to-black rounded-2xl shadow-md hover:shadow-xl transition p-6 text-center border border-gray-700"
    >
      <div className="text-6xl">💿</div>
      <h2 className="mt-2 text-lg font-bold">{title}</h2>
      <p className="text-sm text-gray-400">Release ID: {releaseId}</p>
    </motion.div>
  );
}
