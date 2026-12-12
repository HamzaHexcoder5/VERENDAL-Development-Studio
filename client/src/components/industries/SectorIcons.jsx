// Bespoke sector marks for the industries workflow canvas. One icon per sector,
// all drawn on the same 24 grid with the same 1.6 stroke so they sit together
// inside a node, inside the inspector and inside the hero map without ever
// looking like a mixed set. They inherit currentColor, so a node only has to
// set its own text colour.

function Mark({ className = '', children }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/* Retail — a carrier bag with a handle. */
export function RetailIcon({ className }) {
  return (
    <Mark className={className}>
      <path d="M5.6 8h12.8l-1 11.4a1.6 1.6 0 0 1-1.6 1.4H8.2a1.6 1.6 0 0 1-1.6-1.4L5.6 8Z" />
      <path d="M9 8V6.6a3 3 0 0 1 6 0V8" />
      <path d="M9.6 13h4.8" />
    </Mark>
  );
}

/* Health — a single ECG trace. */
export function HealthIcon({ className }) {
  return (
    <Mark className={className}>
      <path d="M3 12.4h3.4l1.7-4.3 3.5 8.6 2.4-5.3 1.6 2.9 1.4-1.9H21" />
    </Mark>
  );
}

/* Public — a civic hall: pediment, columns, plinth. */
export function PublicIcon({ className }) {
  return (
    <Mark className={className}>
      <path d="M3.4 10.2 12 4.8l8.6 5.4" />
      <path d="M6 10.8v6.8M10 10.8v6.8M14 10.8v6.8M18 10.8v6.8" />
      <path d="M3.6 18.4h16.8M3.6 21h16.8" />
    </Mark>
  );
}

/* Media — a screen with a play mark. */
export function MediaIcon({ className }) {
  return (
    <Mark className={className}>
      <rect x="3.2" y="4.6" width="17.6" height="12.6" rx="2.4" />
      <path d="M10.4 8.2 15.4 11l-5 2.8V8.2Z" fill="currentColor" stroke="none" />
      <path d="M12 17.6v2.8M8.8 20.6h6.4" />
    </Mark>
  );
}

/* Travel — cabin luggage. */
export function TravelIcon({ className }) {
  return (
    <Mark className={className}>
      <rect x="4.2" y="7.8" width="15.6" height="12.2" rx="2.4" />
      <path d="M9.4 7.8V6.2a2 2 0 0 1 2-2h1.2a2 2 0 0 1 2 2v1.6" />
      <path d="M4.2 13.4h15.6" />
      <path d="M7.4 17h2.2M14.4 17h2.2" />
    </Mark>
  );
}

/* SaaS — a cloud. */
export function SaasIcon({ className }) {
  return (
    <Mark className={className}>
      <path d="M7.4 18.6h9.1a3.6 3.6 0 0 0 .35-7.17 5.45 5.45 0 0 0-10.4-1.05A4.4 4.4 0 0 0 7.4 18.6Z" />
      <path d="M10.6 14.2h4.8" />
    </Mark>
  );
}

export const SECTOR_ICONS = [RetailIcon, HealthIcon, PublicIcon, MediaIcon, TravelIcon, SaasIcon];
