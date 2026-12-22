export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="6" fill="var(--color-navy)" />
      <path d="M8 9.5h16M8 22.5h16" stroke="var(--color-navy-ink)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M23 9.5C16 9.5 18 16 16 16S10 22.5 9 22.5" stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
