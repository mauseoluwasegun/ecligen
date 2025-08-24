"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface KeyboardShortcutProps {
  keys: string[];
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "sidebar";
}

export function KeyboardShortcut({
  keys,
  className,
  size = "sm",
  variant = "default"
}: KeyboardShortcutProps) {
  const sizeClasses = {
    sm: "text-xs px-1.5 py-0.5 min-w-[20px]",
    md: "text-sm px-2 py-1 min-w-[24px]",
    lg: "text-base px-2.5 py-1.5 min-w-[28px]"
  };

  const variantClasses = {
    default: "border-border bg-muted text-muted-foreground",
    sidebar: "border-sidebar-border bg-sidebar-accent/30 text-sidebar-foreground/60"
  };

  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          <kbd
            className={cn(
              "inline-flex items-center justify-center rounded border font-mono font-medium shadow-sm",
              sizeClasses[size],
              variantClasses[variant]
            )}
          >
            {key}
          </kbd>
          {index < keys.length - 1 && (
            <span className={cn(
              "text-xs mx-0.5",
              variant === "sidebar" ? "text-sidebar-foreground/60" : "text-muted-foreground"
            )}>+</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// Utility function to detect OS and return appropriate modifier key
export function getModifierKey(): string {
  if (typeof window !== "undefined") {
    const isMac = /Mac|iPod|iPhone|iPad/.test(navigator.platform);
    return isMac ? "⌘" : "Ctrl";
  }
  return "⌘"; // Default to Mac style
}

// Pre-built common shortcuts
export const CommonShortcuts = {
  search: () => [getModifierKey(), "K"],
  newChat: () => [getModifierKey(), "N"],
  toggleSidebar: () => [getModifierKey(), "B"],
  copy: () => [getModifierKey(), "C"],
  paste: () => [getModifierKey(), "V"],
  save: () => [getModifierKey(), "S"],
  undo: () => [getModifierKey(), "Z"],
  redo: () => [getModifierKey(), "Shift", "Z"],
};
