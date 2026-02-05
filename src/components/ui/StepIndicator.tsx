interface StepIndicatorProps {
  current: number;
  total: number;
  labels?: string[];
  className?: string;
}

export function StepIndicator({
  current,
  total,
  labels,
  className = '',
}: StepIndicatorProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        {Array.from({ length: total }, (_, i) => {
          const step = i + 1;
          const isActive = step === current;
          const isCompleted = step < current;

          return (
            <div key={i} className="flex-1 flex items-center gap-2">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm transition-colors duration-default ${
                  isCompleted
                    ? 'bg-func-success-bg text-func-success-text'
                    : isActive
                      ? 'bg-primary text-surface-white'
                      : 'bg-background-subtle text-text-muted border border-border-subtle'
                }`}
              >
                {isCompleted ? '✓' : step}
              </div>
              {i < total - 1 && (
                <div
                  className={`flex-1 h-1 rounded-full ${
                    isCompleted ? 'bg-func-success-bg' : 'bg-border-subtle'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
      {labels && (
        <div className="text-sm text-text-muted">
          Paso {current} de {total}: {labels[current - 1]}
        </div>
      )}
    </div>
  );
}
