import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TopBar } from './components/TopBar';
import { SimulatorPage } from './pages/SimulatorPage';
import { PassportPage } from './pages/PassportPage';
import { PartnerPage } from './pages/PartnerPage';
import { useDemoStore } from './store/demoStore';
import { getTranslations } from './i18n';

function AppShell() {
  const lang = useDemoStore((s) => s.lang);
  const t = getTranslations(lang);
  const [tooNarrow, setTooNarrow] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 1280 : false
  );

  useEffect(() => {
    const onResize = () => setTooNarrow(window.innerWidth < 1280);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (tooNarrow) {
    return (
      <div className="h-screen w-screen bg-page-bg text-page-ink flex items-center justify-center p-8 text-center">
        <div className="max-w-md bg-page-card border border-black/10 rounded-card p-8 space-y-2">
          <h1 className="text-xl font-bold">Journeys</h1>
          <p className="text-sm text-neutral-600">{t.desktopOnly}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-page-bg">
      <TopBar />
      <Routes>
        <Route path="/" element={<SimulatorPage />} />
        <Route path="/passport" element={<PassportPage />} />
        <Route path="/partner" element={<PartnerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
}
