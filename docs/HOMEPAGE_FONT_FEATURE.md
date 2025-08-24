# Homepage Font Selection Feature

This document describes the implementation of the homepage font selection feature that applies the user's preferred font across all homepage sections.

## Overview

The font selection feature now applies the user's chosen font consistently across:

1. **Homepage** - The main chat interface
2. **Greeting message** - The personalized greeting shown to new users
3. **Search bar** - The conversation search input in the sidebar
4. **Conversation history** - All chat titles and labels in the sidebar

## Implementation Details

### Components Updated

#### 1. Greeting Component (`components/greeting.tsx`)
- Added `useChatFont()` hook to get the selected font class
- Applied font class to the greeting container
- Font is applied to the entire greeting message including the personalized text

#### 2. Chat Search Component (`components/app-sidebar/chat-search.tsx`)
- Added `useChatFont()` hook
- Applied font class to both the search container and input field
- Ensures consistent typography in search functionality

#### 3. Sidebar Chats Component (`components/app-sidebar/sidebar-chats.tsx`)
- Added `useChatFont()` hook to main component and ChatItem subcomponent
- Applied font class to:
  - All sidebar groups (Recent, Today, Yesterday, etc.)
  - Individual chat items and their titles
  - Loading states and empty states
  - Search results

#### 4. Prompt Input Component (`components/prompt-input/prompt-input.tsx`)
- Added `useChatFont()` hook
- Applied font class to:
  - Main prompt input container
  - Textarea placeholder and input text
  - Ensures consistent font in the main input area

#### 5. App Sidebar Component (`components/app-sidebar/app-sidebar.tsx`)
- Added `useChatFont()` hook
- Applied font class to the entire sidebar container
- Provides a fallback font application for any sidebar elements

### Font Application Strategy

The implementation uses a cascading approach:

1. **Component-level application**: Each component applies the font class directly
2. **Container-level application**: Parent containers also apply the font class as a fallback
3. **SSR-safe implementation**: Uses the `useChatFont()` hook which handles server-side rendering safely

### Technical Details

#### Font Hook Usage
```tsx
import { useChatFont } from "@/hooks/use-chat-font";

function MyComponent() {
  const chatFontClass = useChatFont(); // Returns font class like "font-geist"
  
  return (
    <div className={`my-component ${chatFontClass}`}>
      Content with selected font
    </div>
  );
}
```

#### CSS Class Application
The font classes are applied using Tailwind CSS utility classes:
- `font-geist` - Default Geist font
- `font-styrene` - Styrene B font (using Inter substitute)
- `font-geist-mono` - Geist Mono font
- `font-fira-mono` - Fira Mono font

## User Experience

### Immediate Font Changes
- Font changes are applied immediately when user selects a new font in settings
- No page refresh required
- Changes persist across browser sessions

### Consistent Typography
- All homepage sections use the same selected font
- Maintains visual consistency across the entire interface
- Respects user preferences throughout the application

### Responsive Design
- Font changes work across all screen sizes
- Mobile and desktop experiences are consistent
- Font scaling adapts to different viewport sizes

## Testing

### Manual Testing Steps
1. Go to Settings → Theme → Chat Font
2. Select a different font (e.g., change from Geist to Geist Mono)
3. Verify font changes in:
   - Homepage greeting message
   - Sidebar search bar
   - Conversation history items
   - Prompt input area
4. Test with different fonts to ensure all options work
5. Refresh page to verify persistence

### Expected Behavior
- Font changes should be visible immediately
- All text in the specified areas should use the selected font
- Font choice should persist after page refresh
- No layout shifts or visual glitches should occur

## Future Enhancements

### Potential Improvements
1. **Animation transitions**: Add smooth transitions when fonts change
2. **Font preview**: Show live preview in more areas when selecting fonts
3. **Custom font sizes**: Allow users to adjust font sizes per font family
4. **Font weight options**: Provide different weight options for each font

### Accessibility Considerations
- Ensure all fonts meet accessibility standards
- Maintain proper contrast ratios
- Support for users with dyslexia or reading difficulties
- Consider adding font size scaling options

## Troubleshooting

### Common Issues
1. **Font not applying**: Check if component is using `useChatFont()` hook
2. **SSR hydration issues**: Ensure hook is used correctly with mounted state
3. **CSS conflicts**: Verify font classes are not being overridden by other styles

### Debug Steps
1. Check browser developer tools for applied CSS classes
2. Verify font store state in React DevTools
3. Ensure font files are loaded correctly
4. Check for console errors related to font loading
