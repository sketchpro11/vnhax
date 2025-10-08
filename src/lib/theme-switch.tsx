
"use client";

import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

interface ThemeSwitchProps {
  className?: string;
  localTheme: "light" | "dark";
  setLocalTheme: (theme: "light" | "dark") => void;
}

export default function ThemeSwitch({
  className,
  localTheme,
  setLocalTheme,
}: ThemeSwitchProps) {
  const isDark = localTheme === "dark";

  return (
    <button
      onClick={() => setLocalTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative flex h-9 w-16 items-center rounded-full bg-neutral-200 p-1 transition-colors duration-300 ease-in-out dark:bg-neutral-800",
        className,
      )}
      aria-label="Toggle theme"
      type="button"
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "absolute left-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md",
          isDark && "left-auto right-1",
        )}
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-neutral-800" />
        ) : (
          <Sun className="h-4 w-4 text-neutral-800" />
        )}
      </motion.div>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
