"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { BorderBeam } from "./border-beam";

interface AnimatedBeamInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const AnimatedBeamInput = React.forwardRef<
  HTMLInputElement,
  AnimatedBeamInputProps
>(({ className, ...props }, ref) => {
  return (
    <div className="group relative w-full rounded-lg border border-gray-300 bg-background focus-within:border-transparent transition-all">
      <input
        ref={ref}
        className={cn(
          "w-full px-4 py-2.5 border-none bg-transparent outline-none ring-0 focus:ring-0",
          className
        )}
        {...props}
      />
      <BorderBeam />
    </div>
  );
});

AnimatedBeamInput.displayName = "AnimatedBeamInput";

export default AnimatedBeamInput;
