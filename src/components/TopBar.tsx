import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDemoStore } from '../store/demoStore';
import { getTranslations } from '../i18n';
import { JourneysWordmark } from './BrandAssets';

export const TopBar: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const setLang = useDemoStore((s) => s.setLang);
  const t = getTranslations(lang);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-renault-black text-white'
        : 'text-page-ink/75 hover:bg-black/5 hover:text-page-ink'
    }`;

  return (
    <header className="h-16 shrink-0 bg-page-bg border-b border-black/10 px-6 flex items-center justify-between light-page">
      <div className="flex items-center gap-3">
        <JourneysWordmark darkText className="text-xl" />
        <span className="text-sm text-neutral-500 font-medium">· {lang === 'fr' ? 'Démo Renault' : 'Renault demo'}</span>
      </div>

      <nav className="flex items-center gap-1.5 bg-black/[0.04] p-1 rounded-full" aria-label="Demo views">
        <NavLink to="/" end className={navClass}>
          {t.tabInCar}
        </NavLink>
        <NavLink to="/passport" className={navClass}>
          {t.tabPassport}
        </NavLink>
        <NavLink to="/partner" className={navClass}>
          {t.tabPartner}
        </NavLink>
      </nav>

      <div
        className="flex items-center rounded-full bg-white border border-black/10 p-0.5 text-xs font-semibold"
        role="group"
        aria-label="Language"
      >
        <button
          type="button"
          onClick={() => setLang('fr')}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            lang === 'fr' ? 'bg-renault-black text-white' : 'text-neutral-600 hover:text-black'
          }`}
        >
          FR
        </button>
        <button
          type="button"
          onClick={() => setLang('en')}
          className={`px-3 py-1.5 rounded-full transition-colors ${
            lang === 'en' ? 'bg-renault-black text-white' : 'text-neutral-600 hover:text-black'
          }`}
        >
          EN
        </button>
      </div>
    </header>
  );
};
