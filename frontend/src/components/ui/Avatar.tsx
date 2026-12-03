import { cn } from '../../utils/cn';

const AVATAR_TONES = [
  'bg-blue-600 text-white',
  'bg-emerald-600 text-white',
  'bg-amber-600 text-white',
  'bg-slate-700 text-white',
  'bg-sky-700 text-white',
];

function pickTone(initials: string): string {
  const code = initials.charCodeAt(0) || 0;
  return AVATAR_TONES[code % AVATAR_TONES.length];
}

export interface AvatarProps {
  initials: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'h-5 w-5 text-[9px]',
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-14 w-14 text-base',
};

/** Clean geometric initials avatar without fabricated portrait stock assets. */
export function Avatar({
  initials,
  name,
  size = 'md',
  className,
}: AvatarProps) {
  return (
    <span
      role="img"
      aria-label={name ?? initials}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-[var(--bg-surface)] select-none',
        pickTone(initials),
        SIZE_CLASSES[size],
        className,
      )}
    >
      {initials.slice(0, 2).toUpperCase()}
    </span>
  );
}

export function AvatarStack({
  items,
}: {
  items: { initials: string; name: string }[];
}) {
  return (
    <div className="flex items-center -space-x-1">
      {items.map((item) => (
        <Avatar
          key={item.name}
          initials={item.initials}
          name={item.name}
          size="sm"
        />
      ))}
    </div>
  );
}
