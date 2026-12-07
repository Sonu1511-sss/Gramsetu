import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '../../utils/cn';

interface SafeImageProps {
  src?: string;
  alt: string;
  ratio?: '4/3' | '16/9' | 'auto';
  className?: string;
}

export function SafeImage({ src, alt, ratio = '4/3', className }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  const ratioClass =
    ratio === '16/9' ? 'aspect-video' : ratio === '4/3' ? 'aspect-[4/3]' : '';

  if (!src || failed) {
    return (
      <div
        className={cn(
          'bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col items-center justify-center text-[#64748B] text-[11px] gap-1',
          ratioClass,
          className
        )}
      >
        <ImageOff className="w-5 h-5 text-[#94A3B8]" />
        <span>Illustrative Image Unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn('w-full object-cover bg-[#F8FAFC]', ratioClass, className)}
    />
  );
}
