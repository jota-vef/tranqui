export interface TimerState {
  remaining: number;
  isActive: boolean;
  isComplete: boolean;
}

export function createTimer(
  durationMs: number,
  onTick: (state: TimerState) => void,
  onComplete: () => void
) {
  const startTime = Date.now();
  const endTime = startTime + durationMs;
  let animationFrameId: number | null = null;
  let isRunning = true;

  const tick = () => {
    if (!isRunning) return;

    const now = Date.now();
    const remaining = Math.max(0, endTime - now);
    const isComplete = remaining === 0;

    onTick({
      remaining,
      isActive: true,
      isComplete,
    });

    if (isComplete) {
      isRunning = false;
      onComplete();
    } else {
      animationFrameId = requestAnimationFrame(tick);
    }
  };

  const start = () => {
    isRunning = true;
    tick();
  };

  const stop = () => {
    isRunning = false;
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
    }
  };

  const getRemaining = () => {
    const now = Date.now();
    return Math.max(0, endTime - now);
  };

  return { start, stop, getRemaining };
}

export function formatTime(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes > 0) {
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${seconds}s`;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
