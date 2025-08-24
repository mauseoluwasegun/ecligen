"use client";

import { useState, useEffect } from "react";
import { useFontStore } from "@/store/use-font";

/**
 * Hook that provides the chat font class with SSR safety
 * Returns default font during SSR and user's selected font after hydration
 */
export function useChatFont() {
  const [mounted, setMounted] = useState(false);
  const { getChatFontClass } = useFontStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Return default font during SSR, user's font after hydration
  return mounted ? getChatFontClass() : "font-geist";
}

/**
 * Hook that provides the font configuration with SSR safety
 */
export function useChatFontConfig() {
  const [mounted, setMounted] = useState(false);
  const { chatFont, getFontConfig } = useFontStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Return default config during SSR, user's config after hydration
  return mounted ? getFontConfig(chatFont) : getFontConfig("geist");
}
