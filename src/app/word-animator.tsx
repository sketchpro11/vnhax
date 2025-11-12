
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useMemo, useRef, useState } from "react";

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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState<number | string>('auto');
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Memoize words to avoid re-calculation
  const memoizedWords = useMemo(() => words.map(word => word.trim()), [words]);

  useEffect(() => {
    // Calculate the max width of the words
    const calculateMaxWidth = () => {
      let maxWidth = 0;
      spanRefs.current.forEach(span => {
        if (span) {
          maxWidth = Math.max(maxWidth, span.offsetWidth);
        }
      });
      if (maxWidth > 0) {
        setContainerWidth(maxWidth);
      }
    };

    // Use a small timeout to allow fonts to load and spans to render
    const timer = setTimeout(calculateMaxWidth, 100);
    return () => clearTimeout(timer);
  }, [memoizedWords]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % memoizedWords.length);
    }, duration * 1000);

    return () => clearInterval(interval);
  }, [memoizedWords.length, duration]);

  return (
    <div
      style={{ width: containerWidth, height: 'auto' }}
      className={cn(
        "relative inline-flex items-center justify-center align-baseline",
        "bg-black/20 dark:bg-white/10 rounded-lg p-2 overflow-hidden",
        className,
      )}
    >
      <div className="bg-noise opacity-50" />
      {children}
      <AnimatePresence>
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "absolute",
            backgroundImage: "linear-gradient(to top, #9fccfa80, #2463EB)",
          }}
          className="w-full bg-clip-text text-transparent text-center font-bold"
        >
          {memoizedWords[currentIndex]}
        </motion.span>
      </AnimatePresence>
      
      {/* Hidden spans to calculate width */}
      <div style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none' }}>
        {memoizedWords.map((word, index) => (
          <span key={index} ref={el => spanRefs.current[index] = el} className="font-bold">
            {word}
          </span>
        ))}
      </div>

      {/* Visible placeholder to maintain height */}
      <span style={{ visibility: "hidden" }} className="font-bold">
        {memoizedWords.reduce((longest, current) => current.length > longest.length ? current : longest, "")}
      </span>
    </div>
  );
};

export default WordAnimator;
