# Chat Font Selection Feature

This document describes the implementation of the chat font selection feature that allows users to customize the font used in chat messages.

## Overview

The font selection feature provides users with 4 different font options:
- **Geist** - Modern and clean sans-serif font (default)
- **Styrene B** - Distinctive and readable display font (currently using Inter as substitute)
- **Geist Mono** - Monospace variant of Geist
- **Fira Mono** - Popular monospace font for developers

## Implementation

### 1. Font Store (`store/use-font.ts`)
- Uses Zustand for state management
- Persists font selection in localStorage
- Provides font configuration and utility functions

### 2. Font Provider (`components/providers/font-provider.tsx`)
- Applies selected font globally
- Updates CSS custom properties
- Integrates with the app's provider chain

### 3. Font Settings Component (`components/settings/font-settings.tsx`)
- User interface for font selection
- Live preview of different fonts
- Integrated into theme settings page

### 4. Message Component Updates (`components/ui/message.tsx`)
- MessageContent component uses selected font
- Real-time font application to chat messages

## Font Configuration

### Available Fonts

| Font | Type | Description | Use Case |
|------|------|-------------|----------|
| Geist | Sans-serif | Modern, clean, highly readable | General chat messages |
| Styrene B | Sans-serif | Distinctive display font | Unique visual style |
| Geist Mono | Monospace | Code-friendly monospace | Technical discussions |
| Fira Mono | Monospace | Developer-focused monospace | Programming content |

### Font Loading

Fonts are loaded using Next.js font optimization:
- **Google Fonts**: Geist, Geist Mono, Fira Mono, Inter (as Styrene B substitute)
- **Local Fonts**: Styrene B (can be added when font files are available)

## Usage

### For Users
1. Go to Settings → Theme
2. Scroll down to "Chat Font" section
3. Select desired font from the options
4. See real-time preview
5. Font choice is automatically saved

### For Developers

#### Adding New Fonts
1. Add font configuration to `FONT_OPTIONS` in `store/use-font.ts`
2. Import font in `app/layout.tsx`
3. Add CSS class in `app/globals.css`
4. Update TypeScript types if needed

#### Using Font in Components
```tsx
import { useChatFont } from "@/hooks/use-chat-font";

function MyComponent() {
  const fontClass = useChatFont(); // SSR-safe font class

  return (
    <div className={fontClass}>
      Content with selected font
    </div>
  );
}
```

#### SSR/Hydration Safety
The font system includes SSR-safe hooks to prevent hydration mismatches:
- `useChatFont()` - Returns SSR-safe font class
- `useChatFontConfig()` - Returns SSR-safe font configuration
- Default font during SSR, user's selection after hydration

## File Structure

```
├── store/
│   └── use-font.ts                 # Font state management
├── components/
│   ├── providers/
│   │   └── font-provider.tsx       # Font application provider
│   ├── settings/
│   │   └── font-settings.tsx       # Font selection UI
│   └── ui/
│       └── message.tsx             # Updated message component
├── app/
│   ├── fonts/                      # Local font files (Styrene B)
│   ├── layout.tsx                  # Font imports and setup
│   ├── globals.css                 # Font CSS classes
│   └── test-fonts/                 # Font testing page
└── docs/
    └── FONT_FEATURE.md             # This documentation
```

## Styrene B Font Setup

To use Styrene B font properly:

1. Obtain Styrene B font files:
   - StyreneB-Regular.woff2
   - StyreneB-Medium.woff2
   - StyreneB-Bold.woff2

2. Place them in `app/fonts/` directory

3. Update `app/layout.tsx` to reference the actual font files:
```tsx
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
  fallback: ["system-ui", "arial"],
});
```

## Font Application Areas

The selected font is applied to:
- **Chat Messages**: Both user and assistant messages
- **LLM Responses**: All AI-generated content including markdown
- **Reasoning**: AI reasoning explanations (when available)
- **Code Blocks**: Inline and block code snippets
- **Loading States**: Loading messages and status indicators
- **Error Messages**: Error content in chat
- **Chat History**: All historical conversation content

## Testing

Visit `/test-fonts` to:
- Test all font options
- See real-time font switching
- Compare fonts side by side
- Test with different content types (text, code, markdown, reasoning)
- Preview chat messages with selected fonts

## Performance Considerations

- Fonts are preloaded using Next.js optimization
- Font selection is cached in localStorage
- CSS custom properties enable efficient font switching
- Fallback fonts ensure content remains readable

## Browser Support

- Modern browsers with CSS custom property support
- Graceful fallback to system fonts
- WOFF2 format for optimal compression
- Font display: swap for better loading performance
