type IconProps = { className?: string };

const base = 'h-5 w-5';

export function BedIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <path d="M3 17v-6h13a4 4 0 0 1 4 4v2M3 17h18M3 17v2m18-2v2M6 11V8h5v3" strokeLinecap="round" />
    </svg>
  );
}

export function BathIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM7 12V6.5A2.5 2.5 0 0 1 9.5 4c1.2 0 2 .7 2.3 1.7" strokeLinecap="round" />
      <path d="M7 19l-1 2m11-2 1 2" strokeLinecap="round" />
    </svg>
  );
}

export function AreaIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <path d="M4 4h16v16H4z" />
      <path d="M4 9h4V4M20 15h-4v5" strokeLinecap="round" />
    </svg>
  );
}

export function PinIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" strokeLinecap="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function PhoneIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <path
        d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MailIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.93.55 3.72 1.5 5.24L2 22l5.06-1.64a9.9 9.9 0 0 0 4.98 1.32c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.72 13.86c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.02.13-2.94-.66-2.32-.95-3.8-3.36-3.92-3.52-.11-.16-.93-1.28-.93-2.44s.6-1.73.82-1.97c.21-.24.46-.3.61-.3l.44.01c.14 0 .33-.05.51.4.19.46.64 1.6.7 1.72.05.11.09.25 0 .4-.08.16-.16.26-.32.4-.16.16-.33.35-.47.47-.16.16-.33.33-.14.65.18.32.82 1.36 1.77 2.2 1.21 1.08 2.23 1.42 2.55 1.58.32.16.5.14.69-.08.18-.21.79-.92.99-1.24.2-.32.4-.26.68-.16.27.1 1.74.82 2.04.97.3.16.5.24.57.37.07.14.07.79-.17 1.47Z" />
    </svg>
  );
}

export function ArrowIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <path d="M5 12h13m0 0-5.5-5.5M18 12l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="m5 13 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3.5 2" strokeLinecap="round" />
    </svg>
  );
}
