# Aurexia Legends - Light/Dark Theme System

## Overview

The Aurexia Legends platform features a professional, production-grade light and dark theme system that automatically detects the user's device preference while allowing manual override.

## Features

### 1. Automatic Device Detection
- Detects system preference using `prefers-color-scheme` media query
- Automatically applies the user's device theme on first visit
- Remembers user preference in localStorage for subsequent visits

### 2. Three Theme Options
- **Light Mode** - Clean, bright interface optimized for daylight use
- **Dark Mode** - Epic dark fantasy aesthetic with cinematic lighting effects
- **System** - Automatically matches device preference (default)

### 3. Seamless Transitions
- Smooth color transitions between themes (300ms duration)
- No page reload required when switching themes
- Hydration-safe implementation prevents flickering on page load

## Implementation

### Core Files

#### 1. `lib/theme-provider.tsx`
The main theme context provider that:
- Manages theme state (light/dark/system)
- Detects system preference changes
- Persists user choice to localStorage
- Provides `useTheme()` hook for components

```typescript
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
```

#### 2. `components/theme-toggle.tsx`
Interactive UI component for theme switching:
- Three buttons for Light/Dark/System modes
- Visual feedback showing active theme
- Located in navigation bar for easy access

#### 3. `app/globals.css`
Complete CSS theme system:
- Root-level variables for default (dark) theme
- `.light` class selectors for light mode
- `.dark` class selectors for explicit dark mode
- 60+ component-specific light mode overrides

#### 4. `app/layout.tsx`
Layout configuration:
- Early theme script to prevent flash of unstyled content
- ThemeProvider wrapper for theme context
- `suppressHydrationWarning` flag for safe hydration

## Color Palette

### Dark Mode (Epic)
- **Background**: Deep space black (#0a0a1f)
- **Primary**: Golden yellow (#c8a84b)
- **Secondary**: Deep cyan (#0099ff)
- **Accents**: Crimson, Violet, Emerald with glow effects

### Light Mode (Professional)
- **Background**: Clean white (#faf8f6)
- **Primary**: Warm gold (#9b7d4d)
- **Secondary**: Professional cyan (#1a7fb5)
- **Accents**: Muted versions of dark mode colors for sophistication

## Usage

### In Components

#### Using the Theme Hook
```typescript
'use client'

import { useTheme } from '@/lib/theme-provider'

export function MyComponent() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()

  return (
    <div>
      <p>Current theme: {resolvedTheme}</p>
      <button onClick={() => setTheme('light')}>Light Mode</button>
      <button onClick={() => setTheme('dark')}>Dark Mode</button>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}
```

#### Theme Toggle Component
Simply include the theme toggle in your navigation:
```typescript
import { ThemeToggle } from '@/components/theme-toggle'

export function Navigation() {
  return (
    <nav>
      {/* Other nav items */}
      <ThemeToggle />
    </nav>
  )
}
```

### CSS Classes

All component styles automatically respond to theme:
```css
/* Dark mode (default) */
.component {
  background: oklch(0.12 0.04 250);
}

/* Light mode */
.light .component {
  background: oklch(0.92 0.03 250);
}
```

## CSS Variables

The theme system uses 25+ CSS variables that automatically switch based on mode:

| Variable | Dark Mode | Light Mode |
|----------|-----------|-----------|
| `--background` | oklch(0.05 0.02 260) | oklch(0.98 0.01 60) |
| `--foreground` | oklch(0.95 0.01 60) | oklch(0.15 0.02 260) |
| `--primary` | oklch(0.75 0.18 55) | oklch(0.60 0.18 55) |
| `--secondary` | oklch(0.12 0.03 255) | oklch(0.88 0.04 255) |
| `--accent` | oklch(0.55 0.25 200) | oklch(0.50 0.20 200) |

## Browser Support

- Chrome/Edge: Full support (2020+)
- Firefox: Full support (67+)
- Safari: Full support (13+)
- All modern browsers support `prefers-color-scheme` media query

## Performance Considerations

1. **Early Initialization**: Theme is applied via inline script before page render to prevent flash
2. **localStorage Usage**: User preference persists without database calls
3. **CSS-Based**: No JavaScript overhead during rendering, pure CSS transitions
4. **Minimal Bundle Size**: Only 3.6KB theme provider + 57 line toggle component

## Accessibility

- ✅ Respects system accessibility preferences
- ✅ High contrast ratios in both themes
- ✅ No reliance on color alone for information
- ✅ Smooth transitions don't cause motion sickness
- ✅ Theme toggle keyboard accessible

## Customization

To modify the theme colors:

1. Edit color values in `app/globals.css`
2. Update `:root { }` for dark mode
3. Update `.light { }` for light mode
4. Update `.dark { }` if needed
5. Changes apply automatically across entire app

## Troubleshooting

### Flash of Wrong Theme on Load
- ✅ Already handled by inline script in layout.tsx
- The script runs before React hydration to prevent flash

### Theme Not Persisting
- Check browser's localStorage is enabled
- Check if site is in private/incognito mode
- Verify `localStorage.getItem('theme')` returns expected value

### System Theme Not Detecting
- Verify OS has dark/light mode setting enabled
- Check `window.matchMedia('(prefers-color-scheme: dark)').matches`
- Some browsers may require restart after changing system preference

## Future Enhancements

- Per-component theme overrides
- Custom theme creator for users
- Scheduled theme switching (e.g., dark at night)
- A/B testing different color palettes

---

Built with care for the Aurexia Legends platform. Light speed theme switching, epic visual design.
