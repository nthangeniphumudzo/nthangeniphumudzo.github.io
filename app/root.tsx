import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { ARRIVE_SCRIPT } from "./lib/arrive";
import { THEME_SCRIPT } from "./lib/theme";

const FONTS_CSS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap";
import { APP_NAME, SITE_URL, SOCIAL_LINKS, TAGLINE } from "./constants";
import SplashScreen from "./components/SplashScreen";
import CompetitionPopup from "./components/CompetitionPopup";
import FloatingGetApp from "./components/FloatingGetApp";
import { useVisitCounter } from "./lib/visits";
import { useBehaviourTracking } from "./lib/behaviour";
import { useCompetitionReferral } from "./lib/competition";
import { useInfluencerReferral } from "./lib/influencer";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.png", type: "image/png", media: "(prefers-color-scheme: light)" },
  { rel: "icon", href: "/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  // Fetched early but applied without holding up the page (see FONT_LOADER below): text shows at once in the phone's
  // own font and switches to Inter and Space Grotesk when they arrive.
  { rel: "preload", as: "style", href: FONTS_CSS },
];

/* Google Fonts used to block the first paint until its stylesheet arrived (seconds on a weak connection). */
const FONT_LOADER = `(function(){var l=document.createElement("link");l.rel="stylesheet";l.href=${JSON.stringify(FONTS_CSS)};document.head.appendChild(l)})()`;

// Organisation and app identity for search engines. Store links are added here
// once the apps are live (see constants.ts).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: APP_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      sameAs: SOCIAL_LINKS.map(s => s.url),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: APP_NAME,
      description: TAGLINE,
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "EducationalApplication",
      "@id": `${SITE_URL}/#app`,
      name: APP_NAME,
      description:
        "Built to elevate learning: animated experiments, quizzes and an AI tutor that help high school learners understand their school subjects, following the CAPS curriculum.",
      educationalLevel: "High school",
      operatingSystem: "iOS, Android, Web",
      applicationCategory: "EducationalApplication",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* First: count the arrival before anything else loads (lib/arrive.ts). */}
        <script dangerouslySetInnerHTML={{ __html: ARRIVE_SCRIPT }} />
        {/* The device's own light or dark setting, unless this visitor picked one in the footer
            (components/ThemeSwitch.tsx). Runs before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* The gear splash shows once per visit: after the first page, mark it seen so it stays hidden. Never inside
            TikTok, Instagram or Facebook: visitors from a post leave if the first thing they see is a 2-second splash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(/BytedanceWebview|musical_ly|TikTok|trill_|ByteLocale|Instagram|FBAN|FBAV|FB_IAB|FBIOS/i.test(navigator.userAgent)||sessionStorage.getItem('qwilo-splash')){document.documentElement.setAttribute('data-splash-seen','')}else{sessionStorage.setItem('qwilo-splash','1')}}catch(e){}",
          }}
        />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#111111" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: FONT_LOADER }} />
        <noscript>
          <link rel="stylesheet" href={FONTS_CSS} />
        </noscript>
      </head>
      <body>
        <SplashScreen />
        {/* Graph paper behind every page; each section draws its own subject diagrams on it (components/Board.tsx). */}
        <div aria-hidden="true" className="graph-paper pointer-events-none fixed inset-0 -z-20" />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useVisitCounter();
  useBehaviourTracking();
  useCompetitionReferral();
  useInfluencerReferral();
  return (
    <>
      <Outlet />
      <FloatingGetApp />
      <CompetitionPopup />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong";
  let details = "An unexpected error occurred. Try going back to the home page.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "Page not found" : "Error";
    details =
      error.status === 404
        ? "The page you are looking for does not exist. It may have moved."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto max-w-2xl px-5 pt-32 pb-20">
      <p className="text-sm font-semibold text-[var(--accent)]">{isRouteErrorResponse(error) ? String(error.status) : "Error"}</p>
      <h1 className="mt-3 text-4xl font-bold">{message}</h1>
      <p className="mt-4 text-lg text-[var(--text-muted)]">{details}</p>
      <a href="/" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-white dark:bg-white dark:text-ink">
        Back to Qwilo
      </a>
      {stack && (
        <pre className="mt-8 overflow-x-auto rounded-xl bg-[var(--surface-muted)] p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
