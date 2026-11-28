import { type LucideIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import z from "zod";

export type ThemeValue = "light" | "dark" | "system";

export type ThemeOption = {
  value: ThemeValue;
  label: string;
  icon: LucideIcon;
};

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
];

export const THEME_STORAGE_KEY = "theme";

export const themeSchema = z.enum(THEME_OPTIONS.map((theme) => theme.value));

// Runs before hydration so the stored theme is applied without a flash.
export const THEME_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});document.documentElement.className=t==="light"||t==="dark"?t:"system"}catch(e){}`;

const listeners = new Set<() => void>();

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getStoredTheme(): ThemeValue {
  const parsed = themeSchema.safeParse(localStorage.getItem(THEME_STORAGE_KEY));
  return parsed.success ? parsed.data : themeSchema.enum.system;
}

export function setTheme(theme: ThemeValue) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  document.documentElement.className = theme;
  listeners.forEach((listener) => listener());
}
