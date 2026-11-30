import { CheckIcon } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  DEFAULT_THEME,
  getStoredTheme,
  setTheme,
  subscribeTheme,
  THEME_OPTIONS,
} from "@/features/theme/utils/theme";

export function ThemeDropdown(props: ComponentProps<typeof DropdownMenu>) {
  const activeTheme = useSyncExternalStore(
    subscribeTheme,
    getStoredTheme,
    () => DEFAULT_THEME,
  );

  const ActiveIcon =
    THEME_OPTIONS.find((t) => t.value === activeTheme)?.icon ||
    THEME_OPTIONS[0].icon;

  return (
    <DropdownMenu {...props} modal={false}>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Toggle theme">
            <ActiveIcon />
            <span className="sr-only">Toggle theme</span>
          </Button>
        }
      />
      <DropdownMenuContent>
        {THEME_OPTIONS.map((theme) => {
          const ThemeIcon = theme.icon;

          return (
            <DropdownMenuItem
              key={theme.value}
              onClick={() => setTheme(theme.value)}
            >
              <ThemeIcon />
              <span className="flex-1">{theme.label}</span>
              {theme.value === activeTheme ? (
                <CheckIcon className="size-4" />
              ) : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
