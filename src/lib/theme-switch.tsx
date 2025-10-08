
"use client";

import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";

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
        "flex h-10 w-10 items-center justify-center rounded-md border text-foreground transition-colors duration-300 ease-in-out dark:border-neutral-800 border-neutral-200",
        className
      )}
      aria-label="Toggle theme"
      type="button"
    >
      {isDark ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
