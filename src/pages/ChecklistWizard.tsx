import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { StepIndicator } from '../components/ui/StepIndicator';
import { Input } from '../components/ui/Input';

interface Answers {
  [key: string]: string | string[];
}

const QUESTIONS = [
  {
    id: 'notifications_per_day',
    question: '¿Cuántas notificaciones recibís por día?',
    type: 'radio',
    options: ['Pocas (< 10)', 'Moderadas (10-50)', 'Muchas (> 50)'],
  },
  {
    id: 'notification_sources',
    question: '¿De dónde vienen la mayoría? (Seleccioná más de una)',
    type: 'checkbox',
    options: ['Redes sociales', 'Email de trabajo', 'Mensajería', 'Apps varias'],
  },
  {
    id: 'silent_time',
    question: '¿A qué hora querés silenciar todo?',
    type: 'radio',
    options: ['Tarde (17:00+)', 'Noche (21:00+)', 'Siempre silencio activo'],
  },
  {
    id: 'screen_time_limit',
    question: '¿Cuál sería tu límite ideal de screen time diario?',
    type: 'radio',
    options: ['Menos de 1h', '1-3 horas', 'Más de 3 horas'],
  },
  {
    id: 'pop_notifications',
    question: '¿Usás notificaciones emergentes (pop-up)?',
    type: 'radio',
    options: ['Sí, muchas', 'No, las desactivé', 'A veces'],
  },
  {
    id: 'apps_to_silence',
    question: '¿Qué apps debería silenciar primero? (Nombre 1-3)',
    type: 'text',
    placeholder: 'Ej: Instagram, Slack, Gmail',
  },
  {
    id: 'morning_check',
    question: '¿Chequeás el celular cuando te levantás?',
    type: 'radio',
    options: ['Sí, enseguida', 'No, puedo evitarlo', 'A veces'],
  },
  {
    id: 'main_priority',
    question: '¿Cuál es tu límite más importante?',
    type: 'radio',
    options: [
      'Alertas silenciosas',
      'Sin acceso a redes',
      'Sin revisar email constantemente',
    ],
  },
];

export function ChecklistWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const navigate = useNavigate();

  const handleAnswer = (value: string | string[]) => {
    const currentQuestion = QUESTIONS[currentStep - 1];
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/checklist/contrato', { state: { answers } });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleExit = () => {
    navigate('/');
  };

  const currentQuestion = QUESTIONS[currentStep - 1];
  const currentAnswer = answers[currentQuestion.id];
  const isAnswered = currentAnswer !== undefined && currentAnswer !== '' && (Array.isArray(currentAnswer) ? currentAnswer.length > 0 : true);

  return (
    <PageLayout>
      <div className="py-12 max-w-2xl mx-auto">
        <StepIndicator
          current={currentStep}
          total={QUESTIONS.length}
          labels={QUESTIONS.map(q => q.question.substring(0, 30))}
        />

        <div className="mt-12 mb-12">
          <h2 className="text-xl font-bold text-text-main mb-6">{currentQuestion.question}</h2>

          <div className="space-y-3">
            {currentQuestion.type === 'radio' && (
              <div className="space-y-3">
                {currentQuestion.options?.map(option => (
                  <label key={option} className="flex items-center gap-3 cursor-pointer p-3 rounded-md border border-border-subtle hover:bg-background-subtle transition-colors">
                    <input
                      type="radio"
                      name={currentQuestion.id}
                      value={option}
                      checked={currentAnswer === option}
                      onChange={e => handleAnswer(e.target.value)}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-text-main">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {currentQuestion.type === 'checkbox' && (
              <div className="space-y-3">
                {currentQuestion.options?.map(option => (
                  <label key={option} className="flex items-center gap-3 cursor-pointer p-3 rounded-md border border-border-subtle hover:bg-background-subtle transition-colors">
                    <input
                      type="checkbox"
                      name={currentQuestion.id}
                      value={option}
                      checked={
                        Array.isArray(currentAnswer) &&
                        currentAnswer.includes(option)
                      }
                      onChange={e => {
                        const checked = e.target.checked;
                        const newValue = Array.isArray(currentAnswer)
                          ? currentAnswer
                          : [];
                        if (checked) {
                          handleAnswer([...newValue, option]);
                        } else {
                          handleAnswer(newValue.filter(v => v !== option));
                        }
                      }}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-text-main">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {currentQuestion.type === 'text' && (
              <Input
                type="text"
                placeholder={currentQuestion.placeholder}
                value={String(currentAnswer || '')}
                onChange={e => handleAnswer(e.target.value)}
              />
            )}
          </div>
        </div>

        <div className="flex gap-3 justify-between">
          <div className="flex gap-3">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              Atrás
            </Button>
            <Button
              variant="ghost"
              onClick={handleExit}
              className="text-func-error-text hover:bg-func-error-bg"
            >
              Salir
            </Button>
          </div>
          <Button
            onClick={handleNext}
            disabled={!isAnswered}
          >
            {currentStep === QUESTIONS.length ? 'Ver contrato' : 'Siguiente'}
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
