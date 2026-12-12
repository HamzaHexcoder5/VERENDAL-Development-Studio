// Hairline arrows shared by the service pages. Stroke-based so they inherit the
// current text colour and never need a second asset.
export function ArrowRight({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Plus({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M8 2.5v11M2.5 8h11" strokeLinecap="round" />
    </svg>
  );
}

export function Scope({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="8" cy="8" r="4.6" />
      <path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3" strokeLinecap="round" />
    </svg>
  );
}

export function Person({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="8" cy="5.2" r="2.6" />
      <path d="M2.8 13.2c.6-2.6 2.6-4 5.2-4s4.6 1.4 5.2 4" strokeLinecap="round" />
    </svg>
  );
}

export function Code({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M5.4 4 2 8l3.4 4M10.6 4 14 8l-3.4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Key({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="5" cy="11" r="2.4" />
      <path d="m6.9 9.1 6-6M10.6 5.4 12 6.8M12.3 3.7 13.6 5" strokeLinecap="round" />
    </svg>
  );
}

export function Plug({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M5.6 2v3.2M10.4 2v3.2M4 5.2h8v1.9a4 4 0 0 1-8 0V5.2ZM8 11v3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Shield({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M8 1.8 3.2 3.6v4.1c0 3 2.1 5.3 4.8 6.2 2.7-.9 4.8-3.2 4.8-6.2V3.6L8 1.8Z" strokeLinejoin="round" />
      <path d="m6 8 1.5 1.5L10.2 6.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Layers({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M8 2 2.4 5.2 8 8.4l5.6-3.2L8 2Z" strokeLinejoin="round" />
      <path d="m2.4 8 5.6 3.2L13.6 8M2.4 10.8 8 14l5.6-3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Folder({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M2 4.4h4.1l1.3 1.6H14v6H2v-7.6Z" strokeLinejoin="round" />
      <path d="M2 4.4V3.3h4l1.1 1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FileStack({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M5.2 4.2h5.1L12.6 6v6.8H5.2V4.2Z" strokeLinejoin="round" />
      <path d="M3.4 10.8V2.8h5l1.6 1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.2 7.3h3.1M7.2 9.4h2.2" strokeLinecap="round" />
    </svg>
  );
}

export function TrendUp({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M2 12.4 6.1 8.3l2.5 2.4L14 5.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.3 5.3H14v3.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
