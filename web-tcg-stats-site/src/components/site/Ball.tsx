export function Ball({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#ffffff" />
      <path d="M3.5 24a20.5 20.5 0 0 1 41 0Z" fill="#F03A1E" />
      <rect x="3.5" y="22" width="41" height="4" rx="2" fill="#0F1C2E" />
      <circle cx="24" cy="24" r="8.5" fill="#ffffff" stroke="#0F1C2E" strokeWidth="4" />
      <circle cx="24" cy="24" r="21" fill="none" stroke="#0F1C2E" strokeWidth="3.5" />
    </svg>
  );
}
