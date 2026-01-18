import { cn } from '@/lib/utils';

interface NoteBadgeProps {
  value: number;
  className?: string;
}

export function NoteBadge({ value, className }: NoteBadgeProps) {
  const getColor = (note: number) => {
    if (note >= 16) return 'bg-success/10 text-success border-success/30';
    if (note >= 14) return 'bg-primary/10 text-primary border-primary/30';
    if (note >= 10) return 'bg-accent/10 text-accent border-accent/30';
    return 'bg-destructive/10 text-destructive border-destructive/30';
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-semibold border',
        getColor(value),
        className
      )}
    >
      {value.toFixed(1)}/20
    </span>
  );
}
