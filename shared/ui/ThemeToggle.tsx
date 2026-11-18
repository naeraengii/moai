"use client";

import { Moon, Sun } from "lucide-react";

export const THEME_STORAGE_KEY = "moai-theme";

/** Runs before paint so the saved or system theme applies without a flash. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg-neutral-weak)] text-[color:var(--color-fg-neutral)] transition-colors hover:bg-[var(--color-bg-disabled)]"
      aria-label="라이트·다크 모드 전환"
    >
      <Sun className="h-[18px] w-[18px] dark:hidden" />
      <Moon className="hidden h-[18px] w-[18px] dark:block" />
    </button>
  );
}
