"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { IconSearch, IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useChatFont } from "@/hooks/use-chat-font";
import { KeyboardShortcut, CommonShortcuts } from "@/components/ui/keyboard-shortcut";

interface ChatSearchProps {
  onSearchChange: (query: string) => void;
  searchQuery: string;
  className?: string;
}

export function ChatSearch({ onSearchChange, searchQuery, className }: ChatSearchProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const chatFontClass = useChatFont();

  const handleClear = () => {
    onSearchChange("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleClear();
      inputRef.current?.blur();
    }
  };

  // Global keyboard shortcut handler
  React.useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  return (
    <div className={cn("relative", chatFontClass, className)}>
      <div className="relative">
        <IconSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search .."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          className={cn(
            "pl-9 h-9 bg-sidebar-accent/50 border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/60",
            "focus:bg-sidebar-accent focus:ring-1 focus:ring-sidebar-ring",
            isFocused && "bg-sidebar-accent",
            searchQuery ? "pr-9" : "pr-16", // Adjust right padding based on content
            chatFontClass
          )}
        />

        {/* Keyboard shortcut display - only show when not searching and not focused */}
        {!searchQuery && !isFocused && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity duration-200">
            <KeyboardShortcut
              keys={CommonShortcuts.search()}
              size="sm"
              variant="sidebar"
              className="opacity-70 hover:opacity-90 transition-opacity duration-200"
            />
          </div>
        )}

        {/* Clear button - only show when there's search query */}
        {searchQuery && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0 hover:bg-sidebar-accent"
          >
            <IconX className="h-3 w-3" />
            <span className="sr-only">Clear search</span>
          </Button>
        )}
      </div>
      
      {/* Search results indicator */}
      {searchQuery && (
        <div className="mt-2 px-3">
          <p className="text-xs text-muted-foreground">
            Searching for "{searchQuery}"
          </p>
        </div>
      )}
    </div>
  );
}
