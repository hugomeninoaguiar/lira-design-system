/**
 * Re-exports the generated React Native theme.
 * Source of truth lives in `tokens/` — see `dist/react-native/theme.ts`.
 */
export {
  womenTheme,
  womenDarkTheme,
  womenThemes,
  themes,
  type LiraTheme,
  type LiraThemeName,
  type LiraColorScheme,
} from '../../../dist/react-native/theme';

import { womenTheme } from '../../../dist/react-native/theme';

// Backwards-compatible flat exports for existing call sites.
// These are the LIGHT values and never change with the colour scheme.
// Anything that must follow dark mode reads `useLiraTheme()` instead.
export const colors = womenTheme.color;
export const semantic = womenTheme.semantic;
export const space = womenTheme.space;
export const radius = womenTheme.radius;
export const fontSize = womenTheme.fontSize;
export const fontWeight = womenTheme.fontWeight;
export const lineHeight = womenTheme.lineHeight;
export const shadow = womenTheme.shadow;
