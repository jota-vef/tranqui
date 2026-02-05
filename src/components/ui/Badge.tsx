import { ReactNode } from 'react';

type BadgeVariant = 'success' | 'error' | 'warning' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: 'bg-func-success-bg text-func-success-text',
  error: 'bg-func-error-bg text-func-error-text',
  warning: 'bg-func-warning-bg text-func-warning-text',
  neutral: 'bg-background-subtle text-text-muted',
};

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-pill text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
