import { useState } from 'react';
import { cn } from '../../utils/cn';
import { getInitials } from '../../utils/formatters';

export type AvatarSize = 'nav' | 'table' | 'card' | 'detail';

interface AvatarProps {
  src?: string;
  name: string;
  alt?: string;
  size?: AvatarSize;
  className?: string;
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  nav: 'w-8 h-8 text-[11px]',
  table: 'w-9 h-9 text-xs',
  card: 'w-12 h-12 text-sm',
  detail: 'w-24 h-24 text-2xl'
};

const PALETTES = [
  'bg-[#DCFCE7] text-[#14532D] border-[#166534]/20',
  'bg-[#E0F2FE] text-[#075985] border-[#0284C7]/20',
  'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/30',
  'bg-[#EDE9FE] text-[#5B21B6] border-[#7C3AED]/20',
  'bg-[#FCE7F3] text-[#9D174D] border-[#DB2777]/20',
  'bg-[#ECFCCB] text-[#3F6212] border-[#65A30D]/25'
];

function pickPalette(name: string): string {
  if (name.toLowerCase().includes('nehal')) return PALETTES[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return PALETTES[hash % PALETTES.length];
}

export function Avatar({ src, name, alt, size = 'card', className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = getInitials(name);
  const tone = pickPalette(name);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || `${name} illustrative initials avatar`}
        className={cn(
          'rounded-full border flex items-center justify-center font-medium shrink-0 select-none',
          tone,
          SIZE_CLASSES[size],
          className
        )}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || `${name} illustrative demo portrait`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn(
        'rounded-full object-cover border border-[#E2E8F0] shrink-0 bg-[#F8FAFC]',
        SIZE_CLASSES[size],
        className
      )}
    />
  );
}
