"use client";

import { useFontStore } from "@/store/use-font";
import { useEffect, useState } from "react";

export function FontProvider({ children }: { children: React.ReactNode }) {
  const { getChatFontClass } = useFontStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    try {
      // Apply the font class to the document body for chat content
      const fontClass = getChatFontClass();
      document.documentElement.setAttribute('data-chat-font', fontClass);

      // Also add it as a CSS custom property for more flexibility
      document.documentElement.style.setProperty('--chat-font-family', `var(--font-${fontClass.replace('font-', '')})`);
    } catch (error) {
      console.error('Error applying font configuration:', error);
      // Fallback to default font
      document.documentElement.setAttribute('data-chat-font', 'font-geist');
      document.documentElement.style.setProperty('--chat-font-family', 'var(--font-geist)');
    }
  }, [getChatFontClass, mounted]);

  return <>{children}</>;
}
