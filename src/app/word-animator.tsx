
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

  const memoizedWords = useMemo(() => words.map(word => word.trim()), [words]);

  useEffect(() => {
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
    // A small delay to allow fonts to load before calculating width
    const timer = setTimeout(calculateMaxWidth, 100);
    window.addEventListener('resize', calculateMaxWidth);
    
    return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', calculateMaxWidth);
    };
  }, [memoizedWords]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % memoizedWords.length);
    }, duration * 1000);

    return () => clearInterval(interval);
  }, [memoizedWords.length, duration]);

  return (
    <div
      style={{ width: containerWidth, minWidth: containerWidth, lineHeight: 1 }}
      className={cn(
        "relative inline-flex items-center justify-center align-middle",
        "px-2 pt-1 pb-1.5",
        "bg-black/20 dark:bg-white/10 rounded-lg overflow-hidden",
        className,
      )}
    >
      <div className="bg-noise opacity-50" />
      {children}
      <AnimatePresence>
        {memoizedWords.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentIndex ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              backgroundImage: "linear-gradient(to top, #9fccfa80, #2463EB)",
              fontStyle: 'normal',
              fontWeight: 700,
              lineHeight: 1,
              verticalAlign: 'middle'
            }}
            className="w-full bg-clip-text text-transparent text-center"
          >
            {word}
          </motion.span>
        ))}
      </AnimatePresence>
      
      <div style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none', top: '-9999px', left: '-9999px' }}>
        {memoizedWords.map((word, index) => (
          <span key={index} ref={el => spanRefs.current[index] = el} style={{ fontWeight: 700 }}>
            {word}
          </span>
        ))}
      </div>

      <span style={{ visibility: "hidden", fontWeight: 700, lineHeight: 1 }}>
        {memoizedWords.reduce((longest, current) => current.length > longest.length ? current : longest, "")}
      </span>
    </div>
  );
};

export default WordAnimator;
