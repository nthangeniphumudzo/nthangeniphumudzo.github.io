/*
 * Light or dark. A visitor who has not picked one in the footer gets their device's setting (and follows it if it
 * changes while the page is open). A pick in the footer is saved in localStorage on this browser and wins from then on.
 */
export type Theme = "dark" | "light";
export const THEME_KEY = "qwilo-theme";

/* Runs in <head> before the first paint, so the page never flashes the wrong colours. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export function savedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

export function deviceTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
