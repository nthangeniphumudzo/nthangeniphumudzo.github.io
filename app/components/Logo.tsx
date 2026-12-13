/* The QWILO logo (head with gears), from the brand artwork (public/logo.png; logo-128.png is the same at the size
   pages draw it, a few KB instead of 188). Decorative
   wherever it sits beside the QWILO wordmark, so it has no alt text. */
export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return <img src="/logo-128.png" width={128} height={128} alt="" aria-hidden="true" className={`qwilo-logo ${className} object-contain`} />;
}
