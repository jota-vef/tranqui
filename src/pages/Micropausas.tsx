import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Micropausas() {
  const navigate = useNavigate();

  const options = [
    {
      route: '/micropausas/arranque',
      title: 'Arranque',
      duration: '25 min',
      description: 'Setup enfocado. Prepará tu espacio y tu mente para lo que viene.',
    },
    {
      route: '/micropausas/emergencia',
      title: 'Emergencia',
      duration: '60 segundos',
      description: 'Urgente. Respirá profundo y volvé a donde estabas.',
    },
    {
      route: '/micropausas/ojos-cama',
      title: 'Ojos & Cama',
      duration: '2–3 min',
      description: 'Antes de dormir. Desconectá la pantalla y relajá los ojos.',
    },
  ];

  return (
    <PageLayout>
      <div className="py-12 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-text-main mb-2">Micropausas</h1>
        <p className="text-text-muted mb-8">
          Elige una pausa. Una sola cosa. Cuando termines, volvé a tu día.
        </p>

        <div className="grid gap-4">
          {options.map((option) => (
            <Card
              key={option.route}
              className="flex flex-col justify-between hover:border-primary transition-colors"
            >
              <div className="mb-4">
                <h2 className="text-lg font-bold text-text-main mb-1">
                  {option.title}
                </h2>
                <p className="text-sm text-text-muted mb-3">{option.duration}</p>
                <p className="text-text-main text-sm leading-relaxed">
                  {option.description}
                </p>
              </div>
              <Button
                onClick={() => navigate(option.route)}
                variant="primary"
                className="w-full"
              >
                Empezar
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
