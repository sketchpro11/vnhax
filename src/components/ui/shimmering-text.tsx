"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";

interface ShimmeringTextProps extends Omit<HTMLMotionProps<"p">, "children"> {
  text: string;
  duration?: number;
  repeatDelay?: number;
  className?: string;
}

export function ShimmeringText({
  text,
  duration = 2.5,
  repeatDelay = 1,
  className,
  ...props
}: ShimmeringTextProps) {
  const animation = {
    "--x": ["100%", "-100%"],
  };

  const transition = {
    "--x": {
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: repeatDelay,
      duration: duration,
      ease: "linear",
    },
  };

  return (
    <motion.p
      initial={{ "--x": "100%" }}
      animate={animation}
      transition={transition}
      className={cn("pointer-events-none relative w-full", className)}
      {...props}
    >
      <span
        className="relative block text-transparent"
        style={{
          WebkitMaskImage: `linear-gradient(90deg, transparent, white 20%, white 80%, transparent)`,
          maskImage: `linear-gradient(90deg, transparent, white 20%, white 80%, transparent)`,
        }}
      >
        {text}
      </span>
      <span
        style={{
          WebkitMaskImage: `linear-gradient(90deg, transparent, white 20%, white 80%, transparent)`,
          maskImage: `linear-gradient(90deg, transparent, white 20%, white 80%, transparent)`,
          WebkitMaskSize: "40% 100%",
          maskSize: "40% 100%",
          WebkitMaskPosition: "var(--x)",
          maskPosition: "var(--x)",
          WebkitAnimation: "shimmer var(--duration) infinite",
          animation: "shimmer var(--duration) infinite",
          color: "hsl(var(--primary))",
        }}
        className="absolute inset-0 bg-clip-text text-transparent"
      >
        {text}
      </span>
    </motion.p>
  );
}