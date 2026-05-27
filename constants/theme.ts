/**
 * HymnalApp Color Palette
 * Church-appropriate theme with Deep Royal Blue, Gold, White, and Soft Red
 */

import { Platform } from 'react-native';

// Church-appropriate colors
const DEEP_ROYAL_BLUE = '#1a237e';
const GOLD = '#ffd700';
const WHITE = '#ffffff';
const SOFT_RED = '#c62828';
const LIGHT_GRAY = '#f9f9f9';
const DARK_GRAY = '#999999';

export const Colors = {
  light: {
    text: '#333333',
    background: '#ffffff',
    tint: GOLD,
    icon: DEEP_ROYAL_BLUE,
    tabIconDefault: DARK_GRAY,
    tabIconSelected: GOLD,
    primary: DEEP_ROYAL_BLUE,
    accent: GOLD,
    secondary: SOFT_RED,
  },
  dark: {
    text: '#f0f0f0',
    background: '#1a1a1a',
    tint: GOLD,
    icon: GOLD,
    tabIconDefault: DARK_GRAY,
    tabIconSelected: GOLD,
    primary: GOLD,
    accent: SOFT_RED,
    secondary: DEEP_ROYAL_BLUE,
  },
};

export const ChurchColors = {
  primary: DEEP_ROYAL_BLUE,     // Deep Royal Blue
  accent: GOLD,                 // Gold
  background: WHITE,            // White
  secondary: SOFT_RED,          // Soft Red
  lightGray: LIGHT_GRAY,
  darkGray: DARK_GRAY,
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'Georgia',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
