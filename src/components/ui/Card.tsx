import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  elevated?: boolean;
  className?: string;
}

export function Card({ children, title, subtitle, elevated = false, className = '' }: CardProps) {
  const shadowClass = elevated ? 'shadow-soft' : 'shadow-card';

  return (
    <div
      className={`bg-surface-white border border-border-subtle rounded-md p-6 ${shadowClass} ${className}`}
    >
      {title && <h3 className="text-lg font-bold text-text-main mb-1">{title}</h3>}
      {subtitle && <p className="text-sm text-text-muted mb-4">{subtitle}</p>}
      {children}
    </div>
  );
}
