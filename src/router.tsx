import { createBrowserRouter } from 'react-router-dom';
import { Home } from './pages/Home';
import { ChecklistWizard } from './pages/ChecklistWizard';
import { ChecklistContrato } from './pages/ChecklistContrato';
import { Micropausas } from './pages/Micropausas';
import { MicropausaArranque } from './pages/MicropausaArranque';
import { MicropausaEmergencia } from './pages/MicropausaEmergencia';
import { MicropausaOjosCama } from './pages/MicropausaOjosCama';
import { LimpiezaMental } from './pages/LimpiezaMental';
import { Sobre } from './pages/Sobre';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/checklist/preguntas',
      element: <ChecklistWizard />,
    },
    {
      path: '/checklist/contrato',
      element: <ChecklistContrato />,
    },
    {
      path: '/micropausas',
      element: <Micropausas />,
    },
    {
      path: '/micropausas/arranque',
      element: <MicropausaArranque />,
    },
    {
      path: '/micropausas/emergencia',
      element: <MicropausaEmergencia />,
    },
    {
      path: '/micropausas/ojos-cama',
      element: <MicropausaOjosCama />,
    },
    {
      path: '/limpieza',
      element: <LimpiezaMental />,
    },
    {
      path: '/sobre',
      element: <Sobre />,
    },
  ],
  {
    basename: process.env.NODE_ENV === 'production' ? '/tranqui/' : '/',
  }
);
