import React, { useState } from 'react';
import { MapPin, Mic, Award, X } from 'lucide-react';
import { useDemoStore } from '../../store/demoStore';
import { getTranslations } from '../../i18n';
import { JourneysWordmark } from '../BrandAssets';

export const ConsentScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const acceptConsent = useDemoStore((s) => s.acceptConsent);
  const t = getTranslations(lang);

  const [t1, setT1] = useState(false);
  const [t2, setT2] = useState(false);
  const [t3, setT3] = useState(false);
  const [showDataModal, setShowDataModal] = useState(false);

  const canContinue = t1 && t3;

  const rows = [
    {
      id: 'loc',
      icon: MapPin,
      title: t.consent1Title,
      desc: t.consent1Desc,
      checked: t1,
      toggle: () => setT1((v) => !v),
    },
    {
      id: 'voice',
      icon: Mic,
      title: t.consent2Title,
      desc: t.consent2Desc,
      checked: t2,
      toggle: () => setT2((v) => !v),
    },
    {
      id: 'passport',
      icon: Award,
      title: t.consent3Title,
      desc: t.consent3Desc,
      checked: t3,
      toggle: () => setT3((v) => !v),
    },
  ];

  return (
    <div className="w-full h-full bg-cabin-bg px-6 py-4 flex flex-col justify-center relative">
      <div className="max-w-[780px] mx-auto w-full flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-4 pr-24">
          <div>
            <div className="flex items-center gap-3">
              <JourneysWordmark className="text-[22px]" />
              <h1 className="text-[22px] leading-[28px] font-semibold text-white">{t.welcomeTitle}</h1>
            </div>
            <p className="text-[15px] leading-[20px] text-text-secondary mt-0.5">{t.welcomeSub}</p>
          </div>
        </div>

        <div className="space-y-2">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                role="switch"
                aria-checked={row.checked}
                onClick={row.toggle}
                className="w-full min-h-[64px] px-4 py-2 rounded-card bg-cabin-surface border border-cabin-line hover:bg-cabin-surface-2 transition-colors flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-cabin-surface-2 border border-cabin-line flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-[16px] leading-[20px] font-semibold text-white">{row.title}</div>
                    <div className="text-[15px] leading-[19px] text-text-secondary">{row.desc}</div>
                  </div>
                </div>
                <div
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 flex items-center ${
                    row.checked ? 'bg-renault-yellow justify-end' : 'bg-cabin-line justify-start'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full ${
                      row.checked ? 'bg-black' : 'bg-white'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setShowDataModal(true)}
            className="min-h-[64px] px-2 text-[15px] font-medium text-text-secondary hover:text-white underline underline-offset-4"
          >
            {t.howWeUseData}
          </button>

          <button
            type="button"
            disabled={!canContinue}
            onClick={acceptConsent}
            className="min-h-[64px] px-10 rounded-btn bg-renault-yellow text-black text-[18px] font-semibold transition-opacity disabled:opacity-35 disabled:cursor-not-allowed"
          >
            {t.continueBtn}
          </button>
        </div>
      </div>

      {showDataModal && (
        <div className="absolute inset-0 bg-black/75 z-40 flex items-center justify-center p-6">
          <div className="bg-cabin-surface border border-cabin-line rounded-card p-6 max-w-[520px] w-full space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[22px] font-semibold text-white">{t.howWeUseData}</h2>
              <button
                type="button"
                onClick={() => setShowDataModal(false)}
                className="w-10 h-10 rounded-full bg-cabin-surface-2 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[16px] leading-relaxed text-text-secondary">{t.dataModalBody}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowDataModal(false)}
                className="min-h-[64px] px-6 rounded-btn bg-renault-yellow text-black font-semibold text-[16px]"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
