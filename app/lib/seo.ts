import { APP_NAME, SITE_URL, TAGLINE } from "../constants";

/** Builds the <title>, description, canonical and social tags for one page. */
/** A page's own share picture (WhatsApp, Facebook, X): 1200×630 JPEG under 300 KB so WhatsApp shows it large. */
export interface ShareImage {
  path: string;
  width: number;
  height: number;
  alt: string;
}

export function pageMeta(opts: { title: string; description: string; path: string; image?: ShareImage }) {
  const url = `${SITE_URL}${opts.path}`;
  const fullTitle = opts.path === "/" ? `${APP_NAME} — ${TAGLINE}` : `${opts.title} | ${APP_NAME}`;
  return [
    { title: fullTitle },
    { name: "description", content: opts.description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: APP_NAME },
    { property: "og:url", content: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: opts.description },
    ...(opts.image
      ? [
          { property: "og:image", content: `${SITE_URL}${opts.image.path}` },
          { property: "og:image:secure_url", content: `${SITE_URL}${opts.image.path}` },
          { property: "og:image:type", content: "image/jpeg" },
          { property: "og:image:width", content: String(opts.image.width) },
          { property: "og:image:height", content: String(opts.image.height) },
          { property: "og:image:alt", content: opts.image.alt },
          { name: "twitter:image", content: `${SITE_URL}${opts.image.path}` },
        ]
      : [{ property: "og:image", content: `${SITE_URL}/og-image.png` }]),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: opts.description },
  ];
}
