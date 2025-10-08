"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedBeamInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const AnimatedBeamInput = React.forwardRef<
  HTMLInputElement,
  AnimatedBeamInputProps
>(({ className, ...props }, ref) => {
  return (
    <div className="group relative w-full rounded-lg bg-transparent p-[1px] overflow-hidden">
      <motion.div
        className="absolute inset-0 rounded-lg bg-[length:200%_200%] bg-gradient-to-r from-pink-500 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 4,
          ease: "linear",
          repeat: Infinity,
        }}
      />
      <div className="relative rounded-lg bg-white dark:bg-gray-900 z-10">
         <input
          ref={ref}
          className={cn(
            "w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-lg outline-none ring-0 focus:ring-0 group-hover:border-transparent group-focus-within:border-transparent transition-colors",
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
});

AnimatedBeamInput.displayName = "AnimatedBeamInput";

export default AnimatedBeamInput;
