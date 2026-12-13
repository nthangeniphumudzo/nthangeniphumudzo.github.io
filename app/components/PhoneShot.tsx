/*
 * A real screenshot from the QWILO app in a simple phone outline. The screenshot already has the app's status bar
 * and tab bar, so the outline adds only the rim and rounded corners.
 * The rim and corners are sized as a share of the phone's width (an elliptical radius "x% / y%" works out to round
 * corners for a phone this shape), so the phone keeps its shape however small it is drawn, e.g. in the hero on a phone.
 */
export default function PhoneShot({
  src,
  alt,
  className = "",
  width = 1080,
  height = 2400,
  sizes = "(min-width: 640px) 20rem, 70vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  /** How wide the phone is drawn, so the browser picks the smallest picture that is still sharp. */
  sizes?: string;
  /** On screen as the page opens: load it now, not when scrolled to. */
  priority?: boolean;
}) {
  // Each app screenshot has phone-sized WebP copies next to it (name-400.webp, name-720.webp), about a fifth of the
  // JPEG's size. The JPEG stays as the fallback for anything else.
  const base = /^\/screens\/app\/[a-z0-9-]+\.jpg$/.test(src) ? src.replace(/\.jpg$/, "") : null;
  const srcSet = base ? `${base}-400.webp 400w, ${base}-720.webp 720w` : undefined;
  // Corner radius as a share of the width, turned into the matching share of the height so the curve is a circle.
  const ratio = width / height;
  const outer = 13;
  const inner = 10.5;
  return (
    <div
      className={`mx-auto w-full max-w-[20rem] bg-ink p-[3%] shadow-[0_30px_60px_-24px_rgba(17,17,17,0.45)] dark:ring-1 dark:ring-white/15 ${className}`}
      style={{ borderRadius: `${outer}% / ${(outer * ratio).toFixed(2)}%` }}
    >
      <img
        src={base ? `${base}-720.webp` : src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full bg-[var(--bg)]"
        style={{ borderRadius: `${inner}% / ${(inner * ratio).toFixed(2)}%` }}
      />
    </div>
  );
}
