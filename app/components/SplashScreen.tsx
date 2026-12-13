/*
 * The launch splash from the QWILO app (qwilo-app/src/components/brand/AnimatedSplash.tsx), on the website:
 * the head with its three gears turning, shown when the site first opens, then faded away.
 *
 * Plain HTML and CSS (app.css, .qwilo-splash), so it is in the prerendered page and turns from the very first
 * paint, before any JavaScript loads; it also clears itself by CSS, so a script failure can never leave it on
 * screen. It shows once per visit: a small script in <head> (root.tsx) hides it on later pages and reloads.
 * Visitors who ask their device to limit motion never see it, and nor does anyone inside TikTok, Instagram or Facebook.
 *
 * Images are the app's own layers (public/splash/), and the gear positions, sizes, directions and speeds are
 * the app's numbers, as fractions of the logo's width.
 */
const SIZE = 200;

const GEARS = [
  { id: "main", x: 0.4427, y: 0.375, size: 0.2939, direction: 1, periodMs: 3200 },
  { id: "top", x: 0.5979, y: 0.2432, size: 0.165, direction: -1, periodMs: 2200 },
  { id: "left", x: 0.2526, y: 0.4495, size: 0.163, direction: -1, periodMs: 1700 },
] as const;

export default function SplashScreen() {
  return (
    <div className="qwilo-splash" aria-hidden="true">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        {/* Lazy: a hidden splash (inside TikTok, Instagram, Facebook, or after the first page) then downloads nothing. */}
        <img src="/splash/head-static.png" alt="" width={SIZE} height={SIZE} loading="lazy" className="block" />
        {GEARS.map(g => {
          const side = g.size * SIZE;
          return (
            <img
              key={g.id}
              src={`/splash/gear-${g.id}.png`}
              alt=""
              width={side}
              height={side}
              loading="lazy"
              className="qwilo-gear"
              style={{
                left: g.x * SIZE - side / 2,
                top: g.y * SIZE - side / 2,
                animationDuration: `${g.periodMs}ms`,
                animationDirection: g.direction < 0 ? "reverse" : "normal",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
