"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

interface SlideButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name1?: string
  name2?: string
}

const SlideButton = React.forwardRef<HTMLButtonElement, SlideButtonProps>(
  ({ className, name1 = "Text 1", name2 = "Text 2", ...props }, ref) => {
    const [isHovered, setIsHovered] = React.useState(false)

    return (
      <button
        ref={ref}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "group relative flex h-10 items-center justify-center overflow-hidden rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-all duration-300",
          className
        )}
        {...props}
      >
        <div className="relative h-5 w-fit overflow-hidden">
          {/* text 1 */}
          <motion.div
            className="flex items-center"
            animate={{ y: isHovered ? "-100%" : "0%" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <p>{name1}</p>
          </motion.div>

          {/* text 2 */}
          <motion.div
            className="absolute inset-0 flex items-center"
            initial={{ y: "100%" }}
            animate={{ y: isHovered ? "0%" : "100%" }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <p>{name2}</p>
          </motion.div>
        </div>
        {/* arrow icon */}
        <motion.div
          className="absolute"
          initial={{ x: "-150%", opacity: 0 }}
          animate={{
            x: isHovered ? "150%" : "-150%",
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <ArrowRight className="h-4 w-4 text-primary-foreground" />
        </motion.div>
      </button>
    )
  }
)

SlideButton.displayName = "SlideButton"

export default SlideButton
