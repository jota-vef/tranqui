import { ReactNode } from 'react';

type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  children: ReactNode;
  variant?: AlertVariant;
  title?: string;
  className?: string;
}

const variantClasses: Record<AlertVariant, { bg: string; text: string; border: string }> = {
  success: {
    bg: 'bg-func-success-bg',
    text: 'text-func-success-text',
    border: 'border-func-success-text',
  },
  error: {
    bg: 'bg-func-error-bg',
    text: 'text-func-error-text',
    border: 'border-func-error-text',
  },
  warning: {
    bg: 'bg-func-warning-bg',
    text: 'text-func-warning-text',
    border: 'border-func-warning-text',
  },
  info: {
    bg: 'bg-primary-light',
    text: 'text-primary',
    border: 'border-primary',
  },
};

export function Alert({
  children,
  variant = 'info',
  title,
  className = '',
}: AlertProps) {
  const { bg, text, border } = variantClasses[variant];

  return (
    <div
      className={`${bg} ${text} border-l-4 ${border} rounded-md p-4 ${className}`}
      role="alert"
    >
      {title && <h4 className="font-bold mb-1">{title}</h4>}
      <div className="text-sm">{children}</div>
    </div>
  );
}
