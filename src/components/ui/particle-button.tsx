"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const createParticle = (): Omit<Particle, "id"> => {
  const angle = Math.random() * 2 * Math.PI;
  const radius = 50 + Math.random() * 50;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    size: 4 + Math.random() * 4,
    duration: 0.5 + Math.random() * 0.5,
    delay: Math.random() * 0.2,
  };
};

const ParticleButton = ({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      ...createParticle(),
    }));
    setParticles(newParticles);
    rest.onClick?.(event);
  };

  const handleAnimationComplete = (id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <motion.button
      onClick={handleClick}
      className={cn(
        "relative flex items-center justify-center gap-4 overflow-hidden rounded-full font-medium backdrop-blur-xl transition-shadow duration-300 ease-in-out hover:shadow",
        className
      )}
      whileTap={{ scale: 0.95 }}
      {...rest}
    >
      <AnimatePresence>
        {particles.map(({ id, x, y, size, duration, delay }) => (
          <motion.div
            key={id}
            className="absolute rounded-full bg-current"
            initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            animate={{
              x,
              y,
              opacity: 0,
              scale: 0,
            }}
            transition={{
              duration,
              delay,
              ease: "easeOut",
            }}
            style={{
              width: size,
              height: size,
            }}
            onAnimationComplete={() => handleAnimationComplete(id)}
          />
        ))}
      </AnimatePresence>
      {children}
    </motion.button>
  );
};

export default ParticleButton;
