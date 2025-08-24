"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFontStore, FONT_OPTIONS, type ChatFont } from "@/store/use-font";
import { useChatFontConfig } from "@/hooks/use-chat-font";

interface FontDropdownProps {
  className?: string;
  showPreview?: boolean;
}

export function FontDropdown({ className, showPreview = false }: FontDropdownProps) {
  const { chatFont, setChatFont } = useFontStore();
  const currentFont = useChatFontConfig();

  return (
    <Select value={chatFont} onValueChange={(value: ChatFont) => setChatFont(value)}>
      <SelectTrigger className={cn("w-full", className)}>
        <SelectValue>
          <span className={currentFont.className}>{currentFont.name}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {FONT_OPTIONS.map((font) => (
          <SelectItem key={font.id} value={font.id}>
            <div className="flex flex-col gap-1">
              <span className={cn("font-medium", font.className)}>
                {font.name}
              </span>
              {showPreview && (
                <span className={cn("text-xs text-muted-foreground", font.className)}>
                  {font.previewText.substring(0, 30)}...
                </span>
              )}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function MinimalFontDropdown({ className }: { className?: string }) {
  const { chatFont, setChatFont } = useFontStore();
  const currentFont = useChatFontConfig();

  return (
    <Select value={chatFont} onValueChange={(value: ChatFont) => setChatFont(value)}>
      <SelectTrigger
        className={cn(
          "w-full bg-background border-border hover:bg-muted/50",
          className
        )}
      >
        <SelectValue>
          <span className="text-sm">{currentFont.name}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="w-[200px]">
        {FONT_OPTIONS.map((font) => (
          <SelectItem key={font.id} value={font.id} className="text-sm">
            {font.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function useFontDropdown() {
  const currentFont = useChatFontConfig();
  const { chatFont, setChatFont } = useFontStore();

  return {
    currentFont,
    chatFont,
    setChatFont,
    fontOptions: FONT_OPTIONS,
  };
}
