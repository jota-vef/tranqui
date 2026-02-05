import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { CopyButton } from '../components/ui/CopyButton';
import { Alert } from '../components/ui/Alert';
import { detectPlatform } from '../lib/platform';

interface LocationState {
  answers?: Record<string, string | string[]>;
}

export function ChecklistContrato() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showFinal, setShowFinal] = useState(false);
  const { answers = {} } = (location.state as LocationState) || {};

  const generateContract = () => {
    const lines: string[] = [
      '─ MI CONTRATO DE NOTIFICACIONES ─',
      '',
      `Notificaciones por día: ${answers.notifications_per_day || 'No respondido'}`,
      `Fuentes principales: ${
        Array.isArray(answers.notification_sources)
          ? answers.notification_sources.join(', ')
          : 'No respondido'
      }`,
      `Silenciar desde: ${answers.silent_time || 'No respondido'}`,
      `Screen time objetivo: ${answers.screen_time_limit || 'No respondido'}`,
      `Notificaciones pop-up: ${answers.pop_notifications || 'No respondido'}`,
      `Apps a silenciar: ${answers.apps_to_silence || 'No respondido'}`,
      `Verifico celular al despertar: ${answers.morning_check || 'No respondido'}`,
      `Prioridad principal: ${answers.main_priority || 'No respondido'}`,
      '',
      'Firmado con Tranqui',
      new Date().toLocaleDateString('es-AR'),
    ];
    return lines.join('\n');
  };

  const getSettingsInstructions = () => {
    const platform = detectPlatform();

    if (platform === 'ios') {
      return {
        title: 'Silenciar notificaciones en iPhone',
        steps: [
          'Abrí Ajustes',
          'Toca Notificaciones',
          'Seleccioná la app que querés silenciar',
          'Desactivá "Permitir notificaciones"',
        ],
      };
    }

    if (platform === 'android') {
      return {
        title: 'Silenciar notificaciones en Android',
        steps: [
          'Abrí Ajustes',
          'Toca Aplicaciones o Administrador de apps',
          'Seleccioná la app que querés silenciar',
          'Toca Notificaciones y desactivá',
        ],
      };
    }

    return null;
  };

  const contract = generateContract();
  const hasAnswers = Object.keys(answers).length > 0;
  const settingsInstructions = getSettingsInstructions();

  if (showFinal) {
    return (
      <PageLayout>
        <div className="py-12 max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-text-main mb-4">Listo</h1>
          <p className="text-lg text-text-muted mb-8">
            Tu contrato está hecho. Ahora es tu turno de respetarlo.
          </p>
          <p className="text-text-muted mb-8">Cerrá esta pestaña cuando estés listo.</p>
          <Button
            variant="secondary"
            onClick={() => window.close()}
            className="mb-4"
          >
            Cerrar pestaña
          </Button>
          <div className="mt-6">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
            >
              O volvé al inicio
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="py-12 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-text-main mb-2">Tu Contrato</h1>
        <p className="text-text-muted mb-8">
          Aquí está tu límite personal. Sacá una foto, compartilo, o copialo.
        </p>

        {!hasAnswers ? (
          <Card className="text-center">
            <p className="text-text-muted mb-6">
              No hay respuestas. Vuelve al formulario para completarlo.
            </p>
            <Button onClick={() => navigate('/checklist/preguntas')}>
              Volver a las preguntas
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card className="bg-background-subtle border-border-subtle">
              <pre className="text-sm text-text-main whitespace-pre-wrap font-mono leading-relaxed">
                {contract}
              </pre>
            </Card>

            <div className="flex gap-3">
              <CopyButton text={contract} size="md" variant="primary" />
              <Button
                variant="secondary"
                onClick={() => navigate('/checklist/preguntas')}
              >
                Volver a preguntas
              </Button>
            </div>

            {settingsInstructions && (
              <Alert className="bg-primary-light border border-primary">
                <div className="mb-3">
                  <h3 className="font-bold text-text-main">{settingsInstructions.title}</h3>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-sm text-text-main">
                  {settingsInstructions.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </Alert>
            )}

            <Button
              onClick={() => setShowFinal(true)}
              className="w-full"
            >
              Terminé
            </Button>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
