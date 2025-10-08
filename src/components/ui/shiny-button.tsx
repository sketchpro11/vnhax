"use client";

import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import React from "react";

interface ShinyButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
}

const ShinyButton = React.forwardRef<HTMLButtonElement, ShinyButtonProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        {...props}
        className={cn(
          "shiny-button relative rounded-full bg-white text-black dark:bg-black dark:text-white",
          "shadow-[0_0_0_1px_#000000_inset]",
          "dark:shadow-[0_0_0_1px_#FFFFFF50_inset]",
          className
        )}
      >
        {children}
      </motion.button>
    );
  }
);

ShinyButton.displayName = "ShinyButton";

export default ShinyButton;
