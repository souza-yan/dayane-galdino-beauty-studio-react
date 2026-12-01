import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import App from './App';
import CursosPage from './pages/cursos';
import Curso from './pages/curso';
import CursosPresenciaisPage from './pages/cursos-presenciais';
import AtendimentoPage from './pages/Atendimento';
import { cursosOnlineAtivos } from './data/content';
import { courses } from './data/courses';
import './styles.css';

const SITE = 'Dayane Galdino Beauty Studio';

// Título da aba e do Google para cada página.
const titles: Record<string, string> = {
  '/': `${SITE} | Maquiagem e penteado para noivas`,
  '/atendimento': `Beleza da Noiva | ${SITE}`,
  '/cursos': `Cursos online | ${SITE}`,
  '/cursos-presenciais': `Cursos presenciais | ${SITE}`,
};

function AppRoutes() {
  const location = useLocation();

  React.useEffect(() => {
    // Link para uma seção (#produtos): o navegador cuida da rolagem.
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const course = courses.find((item) => location.pathname === `/cursos/${item.slug}`);
    document.title = course ? `${course.title} | ${SITE}` : titles[location.pathname] ?? SITE;
  }, [location.pathname, location.hash]);

  return (
    // A chave faz a página nova aparecer com um fade curto.
    // Só opacidade: um transform aqui quebraria o menu fixo (position: fixed).
    <div className="pageTransition" key={location.pathname}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/atendimento" element={<AtendimentoPage />} />
        {/* Cursos online desligados: quem abrir /cursos volta para o início */}
        <Route path="/cursos" element={cursosOnlineAtivos ? <CursosPage /> : <Navigate to="/" replace />} />
        <Route path="/cursos-presenciais" element={<CursosPresenciaisPage />} />
        <Route path="/cursos/:slug" element={cursosOnlineAtivos ? <Curso /> : <Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);
