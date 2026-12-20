import Logo from "./Logo";
import ThemeSwitch from "./ThemeSwitch";
import { APP_NAME, SOCIAL_LINKS, SUPPORT_EMAIL, TAGLINE } from "../constants";
import { FOOTER_LINKS, LEGAL_LINKS } from "../content";

/* Small one-colour marks that follow the text colour, so they suit light and dark themes. */
function SocialIcon({ name }: { name: (typeof SOCIAL_LINKS)[number]["name"] }) {
  if (name === "TikTok") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer data-track-section="footer" className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <a href="/" className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-[0.2em]">
            <Logo className="h-8 w-8" />
            <span>{APP_NAME.toUpperCase()}</span>
          </a>
          <p className="mt-4 max-w-xs text-[var(--text-muted)]">{TAGLINE}</p>
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            Questions? <a className="font-medium text-[var(--accent)] underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
          <h2 className="mt-6 text-sm font-semibold text-[var(--text-muted)]">Follow us</h2>
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {SOCIAL_LINKS.map(s => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${APP_NAME} on ${s.name} (${s.handle})`}
                  className="inline-flex min-h-11 items-center gap-2 hover:underline"
                >
                  <SocialIcon name={s.name} />
                  <span>{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Site">
          <h2 className="text-sm font-semibold text-[var(--text-muted)]">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
            {FOOTER_LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-track={l.href === "/competition" ? "footer:competition" : undefined}
                  className="inline-flex min-h-11 items-center hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="text-sm font-semibold text-[var(--text-muted)]">Legal</h2>
          <ul className="mt-4 grid gap-y-1">
            {LEGAL_LINKS.map(l => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {APP_NAME}. Built for high school learners.</p>
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  );
}
