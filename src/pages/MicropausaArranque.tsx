import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { createTimer, formatTime, prefersReducedMotion } from '../lib/timer';

const DURATION_MS = 25 * 60 * 1000;

const steps = [
  {
    number: 1,
    title: 'Espacio limpio',
    description: 'Sacá todo lo innecesario de tu escritorio. Solo quedará lo que necesitás.',
  },
  {
    number: 2,
    title: 'Silenciá',
    description: 'Notificaciones apagadas. Mute en apps, en browser, en todo. Sin interrupciones.',
  },
  {
    number: 3,
    title: 'Agua y aire',
    description: 'Un vaso de agua. Una ventana abierta. Tu cuerpo es tu aliado.',
  },
  {
    number: 4,
    title: 'Prioridad clara',
    description: 'Una sola cosa en tu cabeza. ¿Qué es lo más importante ahora?',
  },
  {
    number: 5,
    title: 'Andá',
    description: 'Cerrá esta pantalla y trabajá. El timer sigue corriendo.',
  },
];

export function MicropausaArranque() {
  const navigate = useNavigate();
  const [timeRemaining, setTimeRemaining] = useState(DURATION_MS);
  const [isComplete, setIsComplete] = useState(false);
  const [showSteps, setShowSteps] = useState(true);
  const shouldReduceMotion = prefersReducedMotion();

  useEffect(() => {
    const timer = createTimer(
      DURATION_MS,
      (state) => {
        setTimeRemaining(state.remaining);
        if (state.isComplete) {
          setIsComplete(true);
        }
      },
      () => {
        setIsComplete(true);
      }
    );

    timer.start();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        timer.stop();
      } else {
        const remaining = timer.getRemaining();
        setTimeRemaining(remaining);
        if (remaining > 0) {
          timer.start();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      timer.stop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  if (isComplete) {
    return (
      <PageLayout>
        <div className="py-12 max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-text-main mb-4">Listo</h1>
          <p className="text-lg text-text-muted mb-8">
            Los 25 minutos terminaron. Volvé cuando necesites otra pausa.
          </p>
          <Button onClick={() => navigate('/micropausas')}>Volver a micropausas</Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="py-12 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text-main mb-4">Arranque</h1>
          <div
            className={`text-5xl font-bold text-primary ${
              shouldReduceMotion ? '' : 'tabular-nums'
            }`}
          >
            {formatTime(timeRemaining)}
          </div>
        </div>

        {showSteps && (
          <div className="space-y-4 mb-8">
            {steps.map((step) => (
              <Card key={step.number} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-surface-white rounded-full flex items-center justify-center font-bold">
                  {step.number}
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-text-main mb-1">{step.title}</h3>
                  <p className="text-sm text-text-muted">{step.description}</p>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => setShowSteps(!showSteps)}
            className="flex-1"
          >
            {showSteps ? 'Ocultar pasos' : 'Ver pasos'}
          </Button>
          <Button
            onClick={() => navigate('/micropausas')}
            className="flex-1"
          >
            Terminé
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
