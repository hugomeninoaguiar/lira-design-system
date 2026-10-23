import * as React from 'react';
import {
  themes,
  womenThemes,
  type LiraTheme,
  type LiraThemeName,
  type LiraColorScheme,
} from '../../../dist/react-native/theme';

interface LiraThemeContextValue {
  themeName: LiraThemeName;
  colorScheme: LiraColorScheme;
  theme: LiraTheme;
}

const LiraThemeContext = React.createContext<LiraThemeContextValue>({
  themeName: 'women',
  colorScheme: 'light',
  theme: themes.women as LiraTheme,
});

interface LiraThemeProviderProps {
  themeName?: LiraThemeName;
  /** 'light' or 'dark'. The app decides it (system setting or the user's choice) and passes it in. */
  colorScheme?: LiraColorScheme;
  children: React.ReactNode;
}

/**
 * Wrap the app root with this provider. Women is the only supported theme,
 * in a light and a dark colour scheme.
 *
 *   <LiraThemeProvider colorScheme={scheme}>
 *     <App />
 *   </LiraThemeProvider>
 */
export function LiraThemeProvider({ themeName = 'women', colorScheme = 'light', children }: LiraThemeProviderProps) {
  const value = React.useMemo<LiraThemeContextValue>(
    () => ({ themeName, colorScheme, theme: womenThemes[colorScheme] }),
    [themeName, colorScheme],
  );
  return <LiraThemeContext.Provider value={value}>{children}</LiraThemeContext.Provider>;
}

/** Read the active Lira theme inside any component below LiraThemeProvider. */
export function useLiraTheme(): LiraTheme {
  return React.useContext(LiraThemeContext).theme;
}

/** Read just the active theme name. */
export function useLiraThemeName(): LiraThemeName {
  return React.useContext(LiraThemeContext).themeName;
}

/** 'light' or 'dark', for the few things a token cannot carry (status bar style, keyboard appearance). */
export function useLiraColorScheme(): LiraColorScheme {
  return React.useContext(LiraThemeContext).colorScheme;
}
