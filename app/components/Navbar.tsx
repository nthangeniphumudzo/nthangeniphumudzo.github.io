import Logo from "./Logo";
import GetAppLink from "./GetAppLink";
import { APP_NAME } from "../constants";

const links = [
  { href: "/features", label: "Features" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/child-safety", label: "Learn together" },
  { href: "/faq", label: "FAQ" },
  { href: "/our-story", label: "Our story" },
];

/* Works without JavaScript: the menu is a <details> element on phones, and "Get the app" goes to the foot of the
   home page until the script picks the phone's store. */
export default function Navbar() {
  return (
    <header data-track-section="nav" className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-[0.2em]">
          <Logo className="h-8 w-8 text-[var(--text)]" />
          {/* On the narrowest phones the head logo stands alone, so "Get the app" has room. */}
          <span className="max-[359px]:sr-only">{APP_NAME.toUpperCase()}</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* The one call to action: a phone's own store, or "Get the app" at the foot of the home page (GetAppLink).
              Hidden while the floating card shows (FloatingGetApp, app.css). */}
          <GetAppLink
            where="nav"
            className="nav-get-app inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-4 text-sm font-semibold text-white hover:opacity-90 dark:bg-white dark:text-ink sm:px-5"
          />
          <details className="group relative md:hidden">
            <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[var(--border)]" aria-label="Open menu">
              <span className="block h-0.5 w-5 bg-[var(--text)] shadow-[0_6px_0_var(--text),0_-6px_0_var(--text)]" />
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-14 w-56 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-lg">
              <ul>
                {links.map(l => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="flex min-h-11 items-center rounded-xl px-3 font-medium hover:bg-[var(--surface-muted)]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
