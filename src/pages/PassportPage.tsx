import React, { useState } from 'react';
import { Award, Layers, CreditCard, X, Wrench, ShoppingBag, Package } from 'lucide-react';
import { useDemoStore } from '../store/demoStore';
import { getTranslations } from '../i18n';
import { pastTrips } from '../data/passport';
import { family } from '../data/family';
import { StampBadge } from '../components/BrandAssets';

export const PassportPage: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const arm = useDemoStore((s) => s.arm);
  const stamps = useDemoStore((s) => s.stamps);
  const newlyCollectedStampId = useDemoStore((s) => s.newlyCollectedStampId);
  const creditEuros = useDemoStore((s) => s.creditEuros);

  const t = getTranslations(lang);
  const [modalTitle, setModalTitle] = useState<string | null>(null);

  const totalCollected = stamps.filter((s) => s.collected).length;
  const loireStamps = stamps.filter((s) => s.set === 'loire');
  const loireCollected = loireStamps.filter((s) => s.collected).length;

  const creditOptions = [
    {
      id: 'service',
      icon: Wrench,
      title: t.creditCard1Title,
      desc: t.creditCard1Desc,
      amount: 10,
    },
    {
      id: 'store',
      icon: ShoppingBag,
      title: t.creditCard2Title,
      desc: t.creditCard2Desc,
      amount: 5,
    },
    {
      id: 'accessories',
      icon: Package,
      title: t.creditCard3Title,
      desc: t.creditCard3Desc,
      amount: 5,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-page-bg text-page-ink light-page">
      <div className="max-w-[1120px] mx-auto px-8 py-8 space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-[32px] leading-[38px] font-bold tracking-tight">
                {t.familyPassport}
              </h1>
              <div className="w-16 h-[4px] bg-renault-yellow mt-2 rounded-full" />
            </div>
            <p className="text-[15px] font-medium text-neutral-600">
              {lang === 'fr' ? family.nameFr : family.name} · Renault Scenic E-Tech
            </p>
          </div>
        </header>

        {/* KPI strip */}
        <section className="grid grid-cols-3 gap-5">
          <div className="bg-page-card rounded-card p-5 border border-black/10 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-neutral-500">{t.stampsCollectedKpi}</div>
              <div className="text-3xl font-bold mt-1">{totalCollected}</div>
            </div>
            <div className="w-11 h-11 rounded-full bg-page-bg flex items-center justify-center">
              <Award className="w-5 h-5 text-page-ink" />
            </div>
          </div>

          <div className="bg-page-card rounded-card p-5 border border-black/10 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-neutral-500">{t.setsInProgressKpi}</div>
              <div className="text-3xl font-bold mt-1">2</div>
            </div>
            <div className="w-11 h-11 rounded-full bg-page-bg flex items-center justify-center">
              <Layers className="w-5 h-5 text-page-ink" />
            </div>
          </div>

          <div className="bg-page-card rounded-card p-5 border border-black/10 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-neutral-500">{t.renaultCreditKpi}</div>
              {arm === 'B' ? (
                <div className="text-3xl font-bold mt-1">€{creditEuros}</div>
              ) : (
                <div className="text-sm font-medium text-neutral-500 mt-2">
                  {t.creditsNotActiveArmA}
                </div>
              )}
            </div>
            <div className="w-11 h-11 rounded-full bg-renault-yellow flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-black" />
            </div>
          </div>
        </section>

        {/* Loire stamp collection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[24px] font-semibold">
              {lang === 'fr' ? 'Châteaux de la Loire' : 'Châteaux of the Loire'} · {loireCollected} / 12
            </h2>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {loireStamps.map((st) => {
              const isNew = st.id === newlyCollectedStampId && st.collected;
              return (
                <div
                  key={st.id}
                  className={`bg-page-card rounded-card p-4 border flex flex-col items-center justify-center gap-3 ${
                    isNew ? 'border-black ring-2 ring-renault-yellow' : 'border-black/10'
                  }`}
                >
                  <StampBadge
                    ringText={st.ringText}
                    collected={st.collected}
                    size={96}
                    highlight={isNew}
                    darkContext={false}
                  />
                  <div className="text-center">
                    <div
                      className={`text-[15px] font-semibold ${
                        st.collected ? 'text-page-ink' : 'text-neutral-400'
                      }`}
                    >
                      {lang === 'fr' ? st.nameFr : st.nameEn}
                    </div>
                    {isNew && (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-renault-yellow text-black text-[11px] font-bold">
                        {lang === 'fr' ? 'Nouveau' : 'New'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Past trips table */}
        <section className="space-y-4">
          <h2 className="text-[24px] font-semibold">{t.tripsSection}</h2>
          <div className="bg-page-card rounded-card border border-black/10 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/10 bg-page-bg/60 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  <th className="py-3.5 px-5">{t.colDate}</th>
                  <th className="py-3.5 px-5">{t.colRoute}</th>
                  <th className="py-3.5 px-5">{t.colStops}</th>
                  <th className="py-3.5 px-5">{t.colStamps}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-[15px]">
                {pastTrips.map((trip) => (
                  <tr key={trip.id} className="hover:bg-page-bg/40">
                    <td className="py-3.5 px-5 text-neutral-600">
                      {lang === 'fr' ? trip.dateFr : trip.dateEn}
                    </td>
                    <td className="py-3.5 px-5 font-semibold">
                      {lang === 'fr' ? trip.routeFr : trip.routeEn}
                    </td>
                    <td className="py-3.5 px-5">{trip.stops}</td>
                    <td className="py-3.5 px-5 font-semibold">{trip.stamps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Use your credit (Arm B only) */}
        {arm === 'B' && (
          <section className="space-y-4">
            <h2 className="text-[24px] font-semibold">{t.useYourCredit}</h2>
            <div className="grid grid-cols-3 gap-5">
              {creditOptions.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="bg-page-card rounded-card p-5 border border-black/10 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="w-10 h-10 rounded-lg bg-page-bg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-page-ink" />
                      </div>
                      <h3 className="text-[17px] font-semibold">{card.title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{card.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalTitle(card.title)}
                      className="h-11 px-4 rounded-btn bg-renault-black text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                    >
                      {t.useCreditBtn} €{card.amount}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Footer note */}
        <footer className="pt-2 pb-6 text-xs text-neutral-500 border-t border-black/10">
          {t.creditFooterNote}
        </footer>
      </div>

      {/* Redemption modal */}
      {modalTitle && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-page-card rounded-card p-6 max-w-md w-full border border-black/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">{modalTitle}</h3>
              <button
                type="button"
                onClick={() => setModalTitle(null)}
                className="w-8 h-8 rounded-full hover:bg-page-bg flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 rounded-btn bg-page-bg border border-black/10 text-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {t.creditModalTitle}
              </div>
              <div className="font-mono text-2xl font-bold tracking-widest">JRN-CR-8821</div>
              <p className="text-sm text-neutral-600">{t.creditModalBody}</p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setModalTitle(null)}
                className="h-10 px-5 rounded-btn bg-renault-yellow text-black text-sm font-semibold"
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
