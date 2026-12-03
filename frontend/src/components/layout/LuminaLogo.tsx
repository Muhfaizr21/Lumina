export function LuminaLogo({ size = 28 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary)] text-white shadow-sm"
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.6)}
        height={Math.round(size * 0.6)}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="5" r="2.2" fill="currentColor" />
        <circle cx="12" cy="19" r="2.2" fill="currentColor" />
        <circle cx="5" cy="12" r="2.2" fill="currentColor" />
        <circle cx="19" cy="12" r="2.2" fill="currentColor" />
        <circle cx="7.2" cy="7.2" r="1.7" fill="currentColor" opacity="0.75" />
        <circle cx="16.8" cy="7.2" r="1.7" fill="currentColor" opacity="0.75" />
        <circle cx="7.2" cy="16.8" r="1.7" fill="currentColor" opacity="0.75" />
        <circle cx="16.8" cy="16.8" r="1.7" fill="currentColor" opacity="0.75" />
      </svg>
    </div>
  );
}
