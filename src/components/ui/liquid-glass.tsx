
'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const LiquidGlass = React.forwardRef<
  HTMLDivElement,
  LiquidGlassProps
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden rounded-full',
        'bg-white/10 backdrop-blur-md',
        'border border-white/20',
        'shadow-lg shadow-black/10',
        // Inner shadow for lensing effect
        'before:absolute before:inset-0 before:rounded-full before:shadow-[inset_0_2px_4px_rgba(255,255,255,0.1)]',
        // Subtle top highlight
        'after:absolute after:inset-0 after:rounded-full after:bg-gradient-to-b after:from-white/10 after:to-transparent',
        className
      )}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
});

LiquidGlass.displayName = 'LiquidGlass';
