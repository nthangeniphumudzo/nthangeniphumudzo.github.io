import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { API_URL, APP_NAME, APP_STORE_URL, PLAY_STORE_URL, SITE_URL, SOCIAL_LINKS, TAGLINE } from "./constants";
import SplashScreen from "./components/SplashScreen";
import { useVisitCounter } from "./lib/visits";
import { useBehaviourTracking } from "./lib/behaviour";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.png", type: "image/png", media: "(prefers-color-scheme: light)" },
  { rel: "icon", href: "/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap",
  },
];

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

const firstVisitStoreRedirect = `try{
var p=location.pathname.replace(/\\/+$/,'');
if(!/^\\/(privacy|terms|support|community-guidelines|account-deletion)$/.test(p)&&!localStorage.getItem('qwilo-first-visit')){
localStorage.setItem('qwilo-first-visit','1');
var ua=navigator.userAgent;
if(!/bot|crawl|spider|slurp|lighthouse|headless/i.test(ua)){
var ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1&&!!window.matchMedia&&matchMedia('(any-pointer: coarse)').matches);
var store=ios?${JSON.stringify(APP_STORE_URL)}:/Android/i.test(ua)?${JSON.stringify(PLAY_STORE_URL)}:'';
if(store){
if(location.origin===${JSON.stringify(SITE_URL)}&&!navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'){try{fetch(${JSON.stringify(`${API_URL}/site-visits`)},{method:'POST',keepalive:true,credentials:'omit'})}catch(e){}}
location.replace(store);
}}}}catch(e){}`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* A visitor's first visit from a phone goes straight to the app store: App Store on iPhone and iPad, Google
            Play on Android. Later visits, computers and search engines see the site. The policy and support pages
            never redirect, because the stores and Google check those links. The visit is counted before leaving
            (lib/visits.ts would not get the chance). */}
        <script dangerouslySetInnerHTML={{ __html: firstVisitStoreRedirect }} />
        {/* Dark for everyone unless this visitor chose Light in the footer (components/ThemeSwitch.tsx). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('qwilo-theme')==='light'){document.documentElement.setAttribute('data-theme','light')}}catch(e){}",
          }}
        />
        {/* The gear splash shows once per visit: after the first page, mark it seen so it stays hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('qwilo-splash')){document.documentElement.setAttribute('data-splash-seen','')}else{sessionStorage.setItem('qwilo-splash','1')}}catch(e){}",
          }}
        />
        <link rel="preload" as="image" href="/splash/head-static.png" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#111111" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Meta />
        <Links />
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
  return <Outlet />;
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
