
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";

interface WordAnimatorProps {
  words: string[];
  duration?: number;
  className?: string;
  children?: React.ReactNode;
}

const WordAnimator: React.FC<WordAnimatorProps> = ({
  words,
  duration = 2,
  className = "",
  children,
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, duration * 1000);

    return () => clearInterval(interval);
  }, [words.length, duration]);

  return (
    <div
      style={{
        display: "inline-block",
        position: "relative",
        verticalAlign: "bottom",
      }}
      className={cn(
        "overflow-hidden",
        "bg-black/20 dark:bg-white/10 rounded-lg p-2 relative",
        className,
      )}
    >
      <div className="bg-noise opacity-50" />
      {children}
      <AnimatePresence mode="popLayout">
        <motion.span
          key={currentIndex}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{
            duration: 0.5,
            ease: [0.4, 0.0, 0.2, 1], // Custom easing for smooth animation
          }}
          style={{
            position: "absolute",
            backgroundImage: "linear-gradient(to top, #9fccfa80, #2463EB)",
            left: "50%",
            transform: "translateX(-50%)",
            top: "0.5rem", /* p-2 */
          }}
          className="w-full bg-clip-text text-transparent text-center"
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
      {/* Invisible text to maintain correct spacing */}
      <span style={{ visibility: "hidden" }} className="text-center">{words[currentIndex]}</span>
    </div>
  );
};

export default WordAnimator;
