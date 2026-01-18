import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: {
    value: number;
    positive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent' | 'success';
  delay?: number;
}

const variantStyles = {
  default: 'bg-card',
  primary: 'gradient-primary text-primary-foreground',
  accent: 'gradient-accent text-accent-foreground',
  success: 'bg-success text-success-foreground',
};

export function StatsCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  variant = 'default',
  delay = 0,
}: StatsCardProps) {
  const isColored = variant !== 'default';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.4 }}
      className={cn(
        'p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300',
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={cn(
            'text-sm font-medium',
            isColored ? 'opacity-80' : 'text-muted-foreground'
          )}>
            {title}
          </p>
          <p className="text-3xl font-display font-bold mt-2">{value}</p>
          {description && (
            <p className={cn(
              'text-sm mt-2',
              isColored ? 'opacity-70' : 'text-muted-foreground'
            )}>
              {description}
            </p>
          )}
          {trend && (
            <p className={cn(
              'text-sm mt-2 font-medium',
              trend.positive ? 'text-success' : 'text-destructive'
            )}>
              {trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className={cn(
          'p-3 rounded-xl',
          isColored ? 'bg-white/20' : 'bg-primary/10'
        )}>
          <Icon className={cn(
            'w-6 h-6',
            isColored ? 'text-current' : 'text-primary'
          )} />
        </div>
      </div>
    </motion.div>
  );
}
