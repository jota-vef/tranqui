import { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Textarea({
  label,
  error,
  helperText,
  id,
  className = '',
  disabled,
  rows = 4,
  ...props
}: TextareaProps) {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
  const errorState = error ? 'border-func-error-text bg-func-error-bg' : 'border-border-subtle';

  return (
    <div className="w-full mb-4">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-text-main mb-2"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        disabled={disabled}
        rows={rows}
        className={`w-full px-4 py-2.5 border rounded-md text-base text-text-main placeholder-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus resize-none ${errorState} ${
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
