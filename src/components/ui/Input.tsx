import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  id,
  className = '',
  disabled,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorState = error ? 'border-func-error-text bg-func-error-bg' : 'border-border-subtle';

  return (
    <div className="w-full mb-4">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text-main mb-2"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        disabled={disabled}
        className={`w-full px-4 py-2.5 border rounded-md text-base text-text-main placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus ${errorState} ${
          disabled ? 'bg-background-subtle opacity-50 cursor-not-allowed' : 'bg-surface-white'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-xs text-func-error-text mt-1">{error}</p>
      )}
      {helperText && !error && (
        <p className="text-xs text-text-muted mt-1">{helperText}</p>
      )}
    </div>
  );
}
