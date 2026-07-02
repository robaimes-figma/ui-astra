import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ColorTheme = "light" | "dark";
export type Accent = "green" | "gray" | "blue";
export type RadiusMode = "rounded" | "sharp" | "pill";

export interface ThemeState {
  theme: ColorTheme;
  accent: Accent;
  radius: RadiusMode;
}

export interface ThemeContextValue extends ThemeState {
  setTheme: (theme: ColorTheme) => void;
  setAccent: (accent: Accent) => void;
  setRadius: (radius: RadiusMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  /** Initial color mode. @default "light" */
  defaultTheme?: ColorTheme;
  /** Initial accent ramp. @default "green" */
  defaultAccent?: Accent;
  /** Initial corner-radius mode. @default "rounded" */
  defaultRadius?: RadiusMode;
  /**
   * Element that receives the `data-theme` / `data-accent` / `data-radius`
   * attributes. Defaults to the document root (`<html>`). Pass a ref's element
   * (or any HTMLElement) to scope theming to a subtree.
   */
  target?: HTMLElement | null;
}

/**
 * Manages the `data-theme`, `data-accent`, and `data-radius` attributes that
 * drive the token overrides in tokens.css. Applies them to the document root
 * by default so the whole app re-themes; the values are also exposed via
 * `useTheme()` for building theme switchers.
 */
export function ThemeProvider({
  children,
  defaultTheme = "light",
  defaultAccent = "green",
  defaultRadius = "rounded",
  target,
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<ColorTheme>(defaultTheme);
  const [accent, setAccent] = useState<Accent>(defaultAccent);
  const [radius, setRadius] = useState<RadiusMode>(defaultRadius);

  useEffect(() => {
    const el =
      target ?? (typeof document !== "undefined" ? document.documentElement : null);
    if (!el) return;
    el.setAttribute("data-theme", theme);
    el.setAttribute("data-accent", accent);
    el.setAttribute("data-radius", radius);
  }, [theme, accent, radius, target]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "light" ? "dark" : "light")),
    [],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, accent, radius, setTheme, setAccent, setRadius, toggleTheme }),
    [theme, accent, radius, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Access and mutate the active theme, accent, and radius mode. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a <ThemeProvider>.");
  }
  return ctx;
}
