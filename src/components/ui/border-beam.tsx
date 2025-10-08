"use client";

import { motion } from "framer-motion";

export function BorderBeam({ duration = 8, size = 100 }) {
  return (
    <motion.div
      id="border-beam"
      className="absolute inset-0 rounded-lg border border-transparent"
      style={{
        maskImage:
          "linear-gradient(white, white) content-box, linear-gradient(white, white)",
        maskComposite: "exclude",
        WebkitMaskComposite: "xor",
      }}
    >
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
        className="absolute inset-0 rounded-lg border-2 border-transparent bg-[length:200%_200%] bg-gradient-to-r from-pink-500 via-blue-500 to-purple-500"
      />
    </motion.div>
  );
}
