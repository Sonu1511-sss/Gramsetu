import { cn } from '../../utils/cn';

export type StatusVariant =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'purple';

interface StatusBadgeProps {
  status: string;
  variant?: StatusVariant;
  className?: string;
  dot?: boolean;
}

export function StatusBadge({ status, variant, className, dot = true }: StatusBadgeProps) {
  let resolvedVariant: StatusVariant = variant || 'neutral';
  const normalized = status.toLowerCase().replace(/_/g, ' ');

  if (!variant) {
    if (
      normalized.includes('completed') ||
      normalized.includes('resolved') ||
      normalized.includes('verified') ||
      normalized.includes('active') ||
      normalized.includes('passed') ||
      normalized.includes('implemented') ||
      normalized.includes('present') ||
      normalized.includes('delivered') ||
      normalized.includes('acknowledged') ||
      normalized.includes('accepted') ||
      normalized.includes('open now') ||
      normalized.includes('approved') ||
      normalized.includes('published') ||
      normalized.includes('public')
    ) {
      resolvedVariant = 'success';
    } else if (
      normalized.includes('delayed') ||
      normalized.includes('critical') ||
      normalized.includes('urgent') ||
      normalized.includes('escalated') ||
      normalized.includes('absent') ||
      normalized.includes('rejected') ||
      normalized.includes('closed') ||
      normalized.includes('reopened') ||
      normalized.includes('emergency')
    ) {
      resolvedVariant = 'danger';
    } else if (
      normalized.includes('risk') ||
      normalized.includes('pending') ||
      normalized.includes('in progress') ||
      normalized.includes('action') ||
      normalized.includes('high') ||
      normalized.includes('needs') ||
      normalized.includes('review') ||
      normalized.includes('inspected')
    ) {
      resolvedVariant = 'warning';
    } else if (
      normalized.includes('new') ||
      normalized.includes('assigned') ||
      normalized.includes('upcoming') ||
      normalized.includes('work order') ||
      normalized.includes('submitted')
    ) {
      resolvedVariant = 'info';
    } else if (normalized.includes('draft')) {
      resolvedVariant = 'purple';
    } else {
      resolvedVariant = 'neutral';
    }
  }

  const styles: Record<StatusVariant, { bg: string; text: string; dotColor: string; border: string }> = {
    success: {
      bg: 'bg-[#DCFCE7]',
      text: 'text-[#14532D]',
      border: 'border-[#166534]/20',
      dotColor: 'bg-[#166534]'
    },
    warning: {
      bg: 'bg-[#FEF3C7]',
      text: 'text-[#92400E]',
      border: 'border-[#F59E0B]/30',
      dotColor: 'bg-[#F59E0B]'
    },
    danger: {
      bg: 'bg-[#FEE2E2]',
      text: 'text-[#991B1B]',
      border: 'border-[#DC2626]/20',
      dotColor: 'bg-[#DC2626]'
    },
    info: {
      bg: 'bg-[#E0F2FE]',
      text: 'text-[#075985]',
      border: 'border-[#0284C7]/20',
      dotColor: 'bg-[#0284C7]'
    },
    purple: {
      bg: 'bg-[#F3E8FF]',
      text: 'text-[#6B21A8]',
      border: 'border-[#9333EA]/20',
      dotColor: 'bg-[#9333EA]'
    },
    neutral: {
      bg: 'bg-[#F1F5F9]',
      text: 'text-[#334155]',
      border: 'border-[#CBD5E1]',
      dotColor: 'bg-[#64748B]'
    }
  };

  const current = styles[resolvedVariant];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap',
        current.bg,
        current.text,
        current.border,
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', current.dotColor)} />}
      <span className="capitalize">{status.replace(/_/g, ' ')}</span>
    </span>
  );
}
