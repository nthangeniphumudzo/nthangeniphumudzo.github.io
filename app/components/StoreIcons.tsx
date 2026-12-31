/* The stores' app icons, as they look on a phone. Decorative: the link around them says where it goes. */

export function AppStoreIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="app-store-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1AC8FC" />
          <stop offset="1" stopColor="#1D6FF2" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5.4" fill="url(#app-store-blue)" />
      <g stroke="#fff" strokeWidth="1.9" strokeLinecap="round" fill="none">
        <path d="M12.9 5.4 7.5 14.7" />
        <path d="M11.1 5.4 17.9 17.2" />
        <path d="M4.9 14.8h8.2M16.6 14.8h2.5" />
        <path d="M6.6 16.6 6.2 17.3" />
      </g>
    </svg>
  );
}

export function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="8 0 496 512" aria-hidden="true" className={className}>
      <path fill="#00A0FF" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" />
      <path fill="#00D95F" d="M325.3 234.3 47 0c17-6 37-1 57.600 13l280.800 161.200-60.100 60.100z" />
      <path fill="#FF3A44" d="M104.600 499C84 513 64 518 47 511.900l278.300-234.200 60.100 60.100L104.600 499z" />
      <path fill="#FFC900" d="m472.200 225.600-86.800-51.400-81.800 81.700 81.800 81.900 88-51.300c18-14.300 18-46.500-1.200-60.900z" />
    </svg>
  );
}

/* The same marks in one colour, for the small "App Store" / "Google Play" line on the floating card. */
export function AppStoreGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="3 3.500 18 15.500" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" fill="none">
        <path d="M12.9 5.4 7.5 14.7" />
        <path d="M11.1 5.4 17.9 17.2" />
        <path d="M4.9 14.8h8.2M16.6 14.8h2.5" />
        <path d="M6.6 16.6 6.2 17.3" />
      </g>
    </svg>
  );
}

export function GooglePlayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="8 0 496 512" aria-hidden="true" className={className}>
      <g fill="currentColor">
        <path opacity=".8" d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" />
        <path d="M325.3 234.3 47 0c17-6 37-1 57.600 13l280.800 161.200-60.100 60.100z" />
        <path d="M104.600 499C84 513 64 518 47 511.900l278.300-234.200 60.100 60.100L104.600 499z" />
        <path opacity=".65" d="m472.200 225.600-86.800-51.400-81.800 81.700 81.800 81.900 88-51.300c18-14.300 18-46.500-1.200-60.900z" />
      </g>
    </svg>
  );
}
