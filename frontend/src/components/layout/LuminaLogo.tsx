import { cn } from '../../utils/cn';

interface LuminaLogoProps {
  size?: number;
  className?: string;
}

/** Custom Lumina hexagonal aperture brand emblem with intrinsic dimensions. */
export function LuminaLogo({ size = 30, className }: LuminaLogoProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0e0f12] ring-1 ring-white/15 shadow-xs',
        className,
      )}
    >
      <img
        src="/lumina-logo.png"
        alt="Lumina logo"
        width={size}
        height={size}
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
