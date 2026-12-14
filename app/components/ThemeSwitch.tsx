import { useEffect, useState } from "react";
import { deviceTheme, savedTheme, THEME_KEY, type Theme } from "../lib/theme";

/*
 * Dark or light, in the footer. Until the visitor picks one, the site follows the device's setting (lib/theme.ts,
 * applied in <head> before the first paint). A pick is kept in localStorage on this browser only.
 */
export default function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    // No pick yet: keep following the device if its setting changes while the page is open.
    const media = window.matchMedia("(prefers-color-scheme: light)");
    function follow() {
      if (savedTheme()) return;
      const next = deviceTheme();
      document.documentElement.setAttribute("data-theme", next);
      setTheme(next);
    }
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  function choose(next: Theme) {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing without storage: the choice lasts for this page only.
    }
  }

  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-1">
      {(["dark", "light"] as const).map((t) => {
        const on = theme === t;
        return (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => choose(t)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
              on ? "bg-[var(--surface)] text-[var(--text)] shadow-sm ring-1 ring-[var(--border)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {t === "dark" ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
            {t === "dark" ? "Dark" : "Light"}
          </button>
        );
      })}
    </div>
  );
}
