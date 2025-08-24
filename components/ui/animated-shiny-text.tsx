"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { forwardRef } from "react";

interface AnimatedShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  shimmerWidth?: number;
}

const AnimatedShinyText = forwardRef<HTMLSpanElement, AnimatedShinyTextProps>(
  ({ className, children, shimmerWidth = 100, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "relative inline-block overflow-hidden bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent dark:from-gray-100 dark:via-gray-300 dark:to-gray-100",
          className
        )}
        {...props}
      >
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:via-white/10"
          style={{
            width: `${shimmerWidth}%`,
            left: `-${shimmerWidth}%`,
          }}
          animate={{
            left: [`-${shimmerWidth}%`, `100%`],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        {children}
      </span>
    );
  }
);

AnimatedShinyText.displayName = "AnimatedShinyText";

export { AnimatedShinyText };
