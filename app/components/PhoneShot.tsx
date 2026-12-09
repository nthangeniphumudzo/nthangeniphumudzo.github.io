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
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}) {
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
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full bg-[var(--bg)]"
        style={{ borderRadius: `${inner}% / ${(inner * ratio).toFixed(2)}%` }}
      />
    </div>
  );
}
