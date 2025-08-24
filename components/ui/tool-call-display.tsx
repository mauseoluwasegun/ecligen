import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { forwardRef } from "react";

interface ToolCallDisplayProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  label: string;
  value: string;
  variant?: "default" | "compact";
}

const ToolCallDisplay = forwardRef<HTMLDivElement, ToolCallDisplayProps>(
  ({ className, icon: Icon, label, value, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-2 rounded-lg border bg-muted/50 p-3",
          variant === "compact" && "p-2",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2 flex-1">
          <Icon className={cn("shrink-0", variant === "compact" ? "size-4" : "size-5")} />
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <span className={cn(
              "font-medium text-foreground",
              variant === "compact" ? "text-xs" : "text-sm"
            )}>
              {label}
            </span>
            <span className={cn(
              "text-muted-foreground break-words",
              variant === "compact" ? "text-xs" : "text-sm"
            )}>
              {value}
            </span>
          </div>
        </div>
      </div>
    );
  }
);

ToolCallDisplay.displayName = "ToolCallDisplay";

export { ToolCallDisplay };
