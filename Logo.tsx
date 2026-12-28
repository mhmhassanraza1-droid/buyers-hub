export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 360 40" role="img" aria-label="Pro Buyers Hub">
      <text x="0" y="29" fill="#ffffff" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="26" letterSpacing="0.5">
        PROBUYERS
      </text>
      <circle cx="214" cy="20" r="13" fill="none" stroke="#ffbd52" strokeWidth="2.5" />
      <path d="M214 12.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7z" fill="#ffbd52" />
      <text x="234" y="29" fill="#ffbd52" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="26" letterSpacing="0.5">
        HUB
      </text>
    </svg>
  );
}
