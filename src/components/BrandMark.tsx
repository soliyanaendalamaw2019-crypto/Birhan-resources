interface BrandMarkProps {
  className?: string;
}

/**
 * Clean geometric emblem representing Birhan (ብርሀን = Light) rising from an open book.
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#0B1F3A" />
      <path d="M18 8V11.5" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
      <path d="M11.6 10.7L13.8 13.1" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
      <path d="M24.4 10.7L22.2 13.1" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 18C13 15.2386 15.2386 13 18 13C20.7614 13 23 15.2386 23 18" fill="#FACC15" />
      <path
        d="M8.5 21C11.6 21 15 22 18 24C21 22 24.4 21 27.5 21V27C24.4 27 21 27.9 18 29.5C15 27.9 11.6 27 8.5 27V21Z"
        fill="#FFFFFF"
      />
      <path d="M18 24V29.5" stroke="#0B1F3A" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
