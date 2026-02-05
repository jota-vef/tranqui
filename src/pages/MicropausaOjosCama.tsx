import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { createTimer, formatTime, prefersReducedMotion } from '../lib/timer';

const DURATION_MS = 2.5 * 60 * 1000;

const steps = [
  {
    number: 1,
    title: 'Alejá la pantalla',
    description: 'Mínimo a un metro. O apagala.',
  },
  {
    number: 2,
    title: 'Cerrá los ojos',
    description: '30 segundos. Que descansen.',
  },
  {
    number: 3,
    title: 'Mové el cuello',
    description: 'Suavemente. Lado a lado, arriba y abajo. Quince segundos.',
  },
  {
    number: 4,
    title: 'Durmiendo',
    description: 'Apagá todo. Descansá.',
  },
];

export function MicropausaOjosCama() {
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
            Los 2.5 minutos terminaron. Que duermas bien.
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
          <h1 className="text-3xl font-bold text-text-main mb-4">Ojos + Cama</h1>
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
