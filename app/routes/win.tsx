import { useEffect } from "react";
import type { Route } from "./+types/win";
import { pageMeta } from "../lib/seo";
import { COMPETITION_SHARE_IMAGE } from "../lib/competition";

/*
 * Where entrants' links point: https://qwilo.co.za/win?r=<code>.
 * WhatsApp, Facebook and X read this page's tags (they don't run scripts) and show the competition banner in the chat.
 * People are sent straight on to the home page with the same code, where the visit is counted (lib/competition.ts).
 */
export function meta(_: Route.MetaArgs) {
  return [
    ...pageMeta({
      title: "Share and win",
      description: "Short CAPS lessons, quizzes and past papers for high school. Share your own Qwilo link: every Friday someone wins the full Qwilo collection.",
      path: "/win",
      image: COMPETITION_SHARE_IMAGE,
    }),
    { name: "robots", content: "noindex" },
  ];
}

const CODE = /^[a-hjkmnp-z2-9]{8}$/;

function homeFor(search: string): string {
  const code = new URLSearchParams(search).get("r")?.trim().toLowerCase();
  return code && CODE.test(code) ? `/?r=${code}` : "/";
}

export default function Win() {
  useEffect(() => {
    window.location.replace(homeFor(window.location.search));
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="text-lg">Opening Qwilo…</p>
      <a href="/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[var(--accent)] underline">
        Go to qwilo.co.za
      </a>
    </main>
  );
}
