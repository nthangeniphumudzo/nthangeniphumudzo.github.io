import type { ReactNode } from "react";
import { useGetApp } from "../lib/getApp";

/* "Get the app", wherever it appears. On an iPhone or iPad it opens the App Store and on Android Google Play,
   in one tap. Everywhere else it goes down to "Get the app" on the home page: on a computer (both stores
   are there), and inside TikTok, Instagram or Facebook, whose browsers can't open the stores, so the
   visitor first needs that section's "Open in Safari / Chrome" button.

   The prerendered link goes to the section, so it works before scripts load; the store is picked in the browser
   (lib/getApp.ts). `label` names the link for screen readers when it wraps a picture.
   `direct` goes straight to a store on a computer too. */
export default function GetAppLink({ where, className, label, direct, children = "Get the app" }: { where: string; className: string; label?: string; direct?: boolean; children?: ReactNode }) {
  const target = useGetApp(where, direct);
  return (
    <a href={target.href} data-track={target.track} aria-label={label} rel={target.external ? "noopener" : undefined} className={className}>
      {children}
    </a>
  );
}
