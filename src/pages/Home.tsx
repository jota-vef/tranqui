import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export function Home() {
  return (
    <PageLayout>
      <div className="py-12 md:py-16 max-w-4xl mx-auto">
        <section className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-4">Tranqui</h1>
          <p className="text-xl text-text-muted mb-2">Baja el ruido digital en 1–5 minutos.</p>
          <p className="text-sm text-text-muted max-w-md mx-auto">
            Entras, haces una cosa, te vas. Sin notificaciones, sin feeds, sin que nada te retenga.
          </p>
        </section>

        <section className="mb-16">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-text-main">Contrato de Notificaciones</h3>
                <Badge variant="neutral">5 min</Badge>
              </div>
              <p className="text-sm text-text-muted mb-4">
                Respondé 8 preguntas y generá tu contrato personal con límites claros.
              </p>
              <Link to="/checklist/preguntas" className="block">
                <Button size="md" className="w-full">Comenzar</Button>
              </Link>
            </Card>

            <Card>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-text-main">Micropausas</h3>
                <Badge variant="neutral">3 min</Badge>
              </div>
              <p className="text-sm text-text-muted mb-4">
                Tres timers para respirar sin ruido: arranque, emergencia, ojos-cama.
              </p>
              <Link to="/micropausas" className="block">
                <Button variant="secondary" size="md" className="w-full">Explorar</Button>
              </Link>
            </Card>

            <Card>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-text-main">Limpieza Mental</h3>
                <Badge variant="neutral">4 min</Badge>
              </div>
              <p className="text-sm text-text-muted mb-4">
                Descargá lo que te pesa. Define un paso mínimo accionable.
              </p>
              <Link to="/limpieza" className="block">
                <Button variant="secondary" size="md" className="w-full">Empezar</Button>
              </Link>
            </Card>
          </div>
        </section>

        <section className="mb-16 bg-background-subtle rounded-md p-8 border border-border-subtle text-center">
          <div className="space-y-4">
            <Link
              to="/micropausas/arranque"
              className="block text-text-main hover:text-primary transition-colors font-medium text-base"
            >
              → Necesito arrancar el día claro
            </Link>
            <Link
              to="/micropausas/emergencia"
              className="block text-text-main hover:text-primary transition-colors font-medium text-base"
            >
              → Me siento ansiedad ahora
            </Link>
            <Link
              to="/limpieza"
              className="block text-text-main hover:text-primary transition-colors font-medium text-base"
            >
              → Quiero vaciar mi mente
            </Link>
          </div>
        </section>

        <section className="text-center pt-8 border-t border-border-subtle">
          <p className="text-text-muted mb-3 text-sm">
            Listo. Cerrá la pestaña.
          </p>
          <Link
            to="/sobre"
            className="text-text-muted hover:text-text-main transition-colors text-xs underline"
          >
            Más info sobre Tranqui
          </Link>
        </section>
      </div>
    </PageLayout>
  );
}
