import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface VStackProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: number | string;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
}

const VStack = forwardRef<HTMLDivElement, VStackProps>(
  ({ className, spacing, align = "start", justify = "start", children, ...props }, ref) => {
    const alignClasses = {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
      baseline: "items-baseline",
    };

    const justifyClasses = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
    };

    const gapClass = spacing ? `gap-${spacing}` : "gap-2";

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col",
          alignClasses[align],
          justifyClasses[justify],
          gapClass,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

VStack.displayName = "VStack";

export { VStack };
