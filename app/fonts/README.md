# Font Files Directory

This directory is for local font files, specifically for the Styrene B font family.

## Current Status

**Styrene B** is currently using **Inter** as a substitute font. To use the actual Styrene B font:

## Adding Styrene B Font Files

1. **Obtain the font files:**
   - StyreneB-Regular.woff2
   - StyreneB-Medium.woff2  
   - StyreneB-Bold.woff2

2. **Place files in this directory:**
   ```
   app/fonts/
   ├── StyreneB-Regular.woff2
   ├── StyreneB-Medium.woff2
   └── StyreneB-Bold.woff2
   ```

3. **Update app/layout.tsx:**
   Replace the current Inter-based implementation:
   ```tsx
   // Current (using Inter as substitute)
   const styreneB = Inter({
     variable: "--font-styrene-b",
     subsets: ["latin"],
     weight: ["400", "500", "700"],
   });
   ```

   With the local font implementation:
   ```tsx
   import localFont from "next/font/local";
   
   const styreneB = localFont({
     src: [
       {
         path: "./fonts/StyreneB-Regular.woff2",
         weight: "400",
         style: "normal",
       },
       {
         path: "./fonts/StyreneB-Medium.woff2",
         weight: "500",
         style: "normal",
       },
       {
         path: "./fonts/StyreneB-Bold.woff2",
         weight: "700",
         style: "normal",
       },
     ],
     variable: "--font-styrene-b",
     display: "swap",
     fallback: ["Inter", "system-ui", "sans-serif"],
   });
   ```

4. **Update the font description:**
   In `store/use-font.ts`, remove the "(using Inter substitute)" text:
   ```tsx
   {
     id: "styrene-b",
     name: "Styrene B",
     description: "Distinctive and readable display font",
     className: "font-styrene",
     previewText: "The quick brown fox jumps over the lazy dog",
     category: "sans",
   },
   ```

## Font Licensing

Make sure you have proper licensing for the Styrene B font before adding the files to your project.

## Testing

After adding the font files:
1. Restart the development server
2. Visit `/test-fonts` to verify the font loads correctly
3. Check the font selection in Settings → Theme
