import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { CopyButton } from '../components/ui/CopyButton';

type Phase = 'dump' | 'item-select' | 'mini-step' | 'summary';

export function LimpiezaMental() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('dump');
  const [dumpedText, setDumpedText] = useState('');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [miniStep, setMiniStep] = useState('');

  const items = dumpedText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const handleDumpNext = () => {
    if (items.length === 0) return;
    setPhase('item-select');
  };

  const handleItemSelect = (item: string) => {
    setSelectedItem(item);
    setPhase('mini-step');
  };

  const handleMiniStepNext = () => {
    if (miniStep.trim().length === 0) return;
    setPhase('summary');
  };

  const handleReset = () => {
    setPhase('dump');
    setDumpedText('');
    setSelectedItem(null);
    setMiniStep('');
  };

  const summaryText = `TAREA: ${selectedItem || ''}\nPASO MÍNIMO: ${miniStep}`;

  if (phase === 'dump') {
    return (
      <PageLayout>
        <div className="py-12 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-text-main mb-2">Limpieza Mental</h1>
          <p className="text-text-muted mb-8">
            Vacía todo. Una cosa por línea. Sin pensar.
          </p>

          <Textarea
            value={dumpedText}
            onChange={(e) => setDumpedText(e.target.value)}
            placeholder="Qué te desconecta. Qué te asusta. Qué falta. Una línea cada cosa."
            rows={8}
            helperText={items.length > 0 ? `${items.length} cosa${items.length !== 1 ? 's' : ''}` : ''}
          />

          <div className="flex gap-3">
            <Button
              onClick={handleReset}
              variant="secondary"
              className="flex-1"
            >
              Limpiar todo
            </Button>
            <Button
              onClick={handleDumpNext}
              disabled={items.length === 0}
              className="flex-1"
            >
              Siguiente
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (phase === 'item-select') {
    return (
      <PageLayout>
        <div className="py-12 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-text-main mb-2">Elegí una</h1>
          <p className="text-text-muted mb-8">
            ¿Cuál es la que más te pesa? Esa.
          </p>

          <div className="space-y-3 mb-8">
            {items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleItemSelect(item)}
                className="w-full text-left cursor-pointer transition-colors hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed bg-transparent border-0 p-0"
              >
                <Card className="hover:border-primary hover:bg-primary-light">
                  <p className="text-text-main font-medium">{item}</p>
                </Card>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setPhase('dump')}
              variant="secondary"
              className="flex-1"
            >
              Volver
            </Button>
            <Button
              onClick={handleReset}
              variant="secondary"
              className="flex-1"
            >
              Limpiar todo
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (phase === 'mini-step') {
    return (
      <PageLayout>
        <div className="py-12 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-text-main mb-2">Paso ridículamente pequeño</h1>
          <p className="text-text-muted mb-6">
            Tan pequeño que no te da miedo. Tan pequeño que es ridículo.
          </p>

          <Card className="mb-6 bg-primary-light border-primary-light">
            <p className="text-text-main font-bold mb-1">Tu tarea:</p>
            <p className="text-text-muted">{selectedItem}</p>
          </Card>

          <Textarea
            value={miniStep}
            onChange={(e) => setMiniStep(e.target.value)}
            placeholder="Escribí el micro-paso. Ej: Abrir el documento. O: Llamar 30 segundos. O: Escribir el subject."
            rows={5}
          />

          <div className="flex gap-3">
            <Button
              onClick={() => setPhase('item-select')}
              variant="secondary"
              className="flex-1"
            >
              Volver
            </Button>
            <Button
              onClick={handleMiniStepNext}
              disabled={miniStep.trim().length === 0}
              className="flex-1"
            >
              Listo
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (phase === 'summary') {
    return (
      <PageLayout>
        <div className="py-12 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-text-main mb-2">Tu plan</h1>
          <p className="text-text-muted mb-8">
            Esto es todo lo que necesitás hacer. Ahora.
          </p>

          <Card className="mb-8 bg-primary-light border-primary-light p-6">
            <div className="font-mono text-sm text-text-main leading-relaxed whitespace-pre-wrap break-words">
              {summaryText}
            </div>
          </Card>

          <div className="flex gap-3 mb-6">
            <div className="flex-1">
              <CopyButton text={summaryText} label="Copiar" variant="primary" />
            </div>
            <Button
              onClick={() => setPhase('mini-step')}
              variant="secondary"
              className="flex-1"
            >
              Editar
            </Button>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleReset}
              variant="secondary"
              className="flex-1"
            >
              Limpiar todo
            </Button>
            <Button
              onClick={() => navigate('/')}
              className="flex-1"
            >
              Terminé
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }
}
