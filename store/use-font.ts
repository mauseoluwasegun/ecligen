import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ChatFont = "geist" | "styrene-b" | "geist-mono" | "fira-mono" | "space-grotesk" | "ibm-plex-sans" | "open-sans" | "noto-sans-jp";

export interface FontConfig {
  id: ChatFont;
  name: string;
  description: string;
  className: string;
  previewText: string;
  category: "sans" | "mono";
}

export const FONT_OPTIONS: FontConfig[] = [
  {
    id: "geist",
    name: "Geist",
    description: "Modern and clean sans-serif font",
    className: "font-geist",
    previewText: "The quick brown fox jumps over the lazy dog",
    category: "sans",
  },
  {
    id: "styrene-b",
    name: "Styrene B",
    description: "Distinctive and readable display font (using Inter substitute)",
    className: "font-styrene",
    previewText: "The quick brown fox jumps over the lazy dog",
    category: "sans",
  },
  {
    id: "geist-mono",
    name: "Geist Mono",
    description: "Monospace variant of Geist",
    className: "font-geist-mono",
    previewText: "console.log('Hello, World!');",
    category: "mono",
  },
  {
    id: "fira-mono",
    name: "Fira Mono",
    description: "Popular monospace font for developers",
    className: "font-fira-mono",
    previewText: "const message = 'Hello, World!';",
    category: "mono",
  },
  {
    id: "space-grotesk",
    name: "Space Grotesk",
    description: "Modern geometric sans-serif with excellent readability",
    className: "font-space-grotesk",
    previewText: "The quick brown fox jumps over the lazy dog",
    category: "sans",
  },
  {
    id: "ibm-plex-sans",
    name: "IBM Plex Sans",
    description: "Corporate-friendly humanist sans-serif",
    className: "font-ibm-plex-sans",
    previewText: "The quick brown fox jumps over the lazy dog",
    category: "sans",
  },
  {
    id: "open-sans",
    name: "Open Sans",
    description: "Highly legible and versatile humanist font",
    className: "font-open-sans",
    previewText: "The quick brown fox jumps over the lazy dog",
    category: "sans",
  },
  {
    id: "noto-sans-jp",
    name: "Noto Sans JP",
    description: "Clean Japanese font with excellent multilingual support",
    className: "font-noto-sans-jp",
    previewText: "こんにちは世界 - The quick brown fox jumps over the lazy dog",
    category: "sans",
  },
];

type FontStore = {
  chatFont: ChatFont;
  setChatFont: (font: ChatFont) => void;
  getFontConfig: (font: ChatFont) => FontConfig;
  getChatFontClass: () => string;
};

export const useFontStore = create<FontStore>()(
  persist(
    (set, get) => ({
      chatFont: "geist", // Default font
      setChatFont: (font: ChatFont) => set({ chatFont: font }),
      getFontConfig: (font: ChatFont) => 
        FONT_OPTIONS.find(f => f.id === font) || FONT_OPTIONS[0],
      getChatFontClass: () => {
        const { chatFont } = get();
        const config = FONT_OPTIONS.find(f => f.id === chatFont);
        return config?.className || "font-geist";
      },
    }),
    {
      name: "font-storage",
    }
  )
);
