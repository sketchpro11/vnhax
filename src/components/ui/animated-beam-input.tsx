"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedBeamInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const AnimatedBeamInput = React.forwardRef<
  HTMLInputElement,
  AnimatedBeamInputProps
>(({ className, ...props }, ref) => {
  return (
    <div className="animated-beam-input relative w-full overflow-hidden rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
      <div
        className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, #3b82f6 0%, transparent 60%)",
        }}
      />
      <input
        ref={ref}
        className={cn(
          "w-full px-4 py-2.5 border-none bg-transparent outline-none ring-0 focus:ring-0",
          className
        )}
        {...props}
      />
    </div>
  );
});

AnimatedBeamInput.displayName = "AnimatedBeamInput";

export default AnimatedBeamInput;

    