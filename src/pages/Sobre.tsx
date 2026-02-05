import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';

export function Sobre() {
  return (
    <PageLayout>
      <div className="py-12 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-text-main mb-2">Tranqui</h1>
        <p className="text-text-muted mb-12">
          Herramienta mínima para bajar ruido en 1–5 minutos.
        </p>

        <div className="space-y-6">
          <Card title="Por qué existe" subtitle="La filosofía">
            <p className="text-text-main mb-3">
              No queremos que vuelvas mañana. No queremos que abras la app si no la necesitás.
            </p>
            <p className="text-text-muted">
              Entrás cuando estás saturado. Hacés una cosa. Te vas. Punto.
            </p>
          </Card>

          <Card title="Qué es y qué no es" subtitle="Límites importantes">
            <div className="space-y-3">
              <div>
                <p className="text-text-main font-semibold text-sm mb-1">Qué es:</p>
                <p className="text-text-muted text-sm">
                  Un lugar para despejar la mente en el momento. Para definir un paso mínimo y empezar.
                </p>
              </div>
              <div>
                <p className="text-text-main font-semibold text-sm mb-1">Qué no es:</p>
                <p className="text-text-muted text-sm">
                  No es terapia. No es para crisis. Si necesitás ayuda profesional, buscá. Si estás en riesgo, llamá (Argentina: 134).
                </p>
              </div>
            </div>
          </Card>

          <Card title="Datos" subtitle="Qué no hacemos">
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                <span className="text-text-muted text-sm">
                  <span className="text-text-main font-semibold">Sin backend.</span> Todo corre en tu navegador.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                <span className="text-text-muted text-sm">
                  <span className="text-text-main font-semibold">Sin tracking.</span> Sin Google Analytics, sin pixels, sin logs remotos.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                <span className="text-text-muted text-sm">
                  <span className="text-text-main font-semibold">Sin cookies.</span> Sin retargeting, sin seguimiento de sesiones.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                <span className="text-text-muted text-sm">
                  <span className="text-text-main font-semibold">Sin cuenta.</span> No hay login. Lo que escribís se queda en tu dispositivo.
                </span>
              </li>
            </ul>
          </Card>

          <Card title="Por qué no hay rachas o login" subtitle="Una decisión">
            <p className="text-text-main mb-3">
              Las rachas funcionan porque te dan dopamina. Te hacen volver. Es retención disfrazada.
            </p>
            <p className="text-text-muted mb-3">
              La idea acá es lo opuesto: que no tengas razón para volver si no lo necesitás.
            </p>
            <p className="text-text-muted">
              Por eso no hay cuenta, no hay historial, no hay logros. Si volvés, es porque de verdad lo necesitás.
            </p>
          </Card>

          <Card title="Si querés" subtitle="Fijalo en inicio">
            <p className="text-text-muted text-sm">
              Podés poner Tranqui en la pantalla de inicio de tu celular (sin instalar nada). Así lo tenés a mano cuando lo necesités. Nada más.
            </p>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
