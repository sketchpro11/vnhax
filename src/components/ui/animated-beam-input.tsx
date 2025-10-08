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
    <div className="relative w-full">
      <svg
        width="100%"
        height="100%"
        className="absolute inset-0 pointer-events-none"
        style={{
          borderRadius: "inherit",
          offsetPath: `path("M0.5,0.5 H${299.5} V${39.5} H0.5 Z")`,
        }}
      >
        <path
          d={`M0.5,0.5 H${299.5} V${39.5} H0.5 Z`}
          stroke="none"
          fill="none"
        />
      </svg>
      <div className="animated-beam-input relative w-full overflow-hidden rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
        <div
          className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle, #3b82f6 0%, transparent 60%)",
            offsetPath: `path("M0.5,0.5 H${299.5} V${39.5} H0.5 Z")`,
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
    </div>
  );
});

AnimatedBeamInput.displayName = "AnimatedBeamInput";

export default AnimatedBeamInput;
